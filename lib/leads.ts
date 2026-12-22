// Data-access layer for enquiries.
// Submits validated enquiries to POST /api/leads and caches a copy in localStorage.

export type LeadType = "student" | "professional" | "institution" | "general";

export type Lead = {
  id: string;
  createdAt: string;
  type: LeadType;
  status: "New";
  source: { page: string; referrer: string; utm: Record<string, string> };
  consent: { privacyAcknowledged: boolean; contactPermission: boolean; marketing: boolean; recordedAt: string };
  data: Record<string, string>;
};

const KEY = "disha.leads.v1";
const ATTR = "disha.attribution.v1";

export function captureAttribution() {
  try {
    if (sessionStorage.getItem(ATTR)) return;
    const p = new URLSearchParams(window.location.search);
    const utm: Record<string, string> = {};
    ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"].forEach((k) => {
      const v = p.get(k);
      if (v) utm[k] = v.slice(0, 120);
    });
    sessionStorage.setItem(
      ATTR,
      JSON.stringify({ landing: window.location.pathname, referrer: document.referrer.slice(0, 200), utm }),
    );
  } catch {
    /* storage unavailable: attribution is best effort */
  }
}

function readAttribution() {
  try {
    return JSON.parse(sessionStorage.getItem(ATTR) ?? "null") as {
      landing: string;
      referrer: string;
      utm: Record<string, string>;
    } | null;
  } catch {
    return null;
  }
}

export function getLeads(): Lead[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "[]") as Lead[];
  } catch {
    return [];
  }
}

export class LeadError extends Error {
  constructor(
    public code: "rate_limited" | "duplicate" | "storage_failed" | "validation_failed",
    message: string,
    public existingId?: string,
  ) {
    super(message);
  }
}

export type LeadSaveResult = {
  lead: Lead;
  persisted: boolean;
  storage: "supabase" | "webhook" | "none";
};

export async function saveLead(input: {
  type: LeadType;
  data: Record<string, string>;
  consent: { marketing: boolean };
}): Promise<LeadSaveResult> {
  const attr = readAttribution();
  const source = {
    page: window.location.pathname,
    referrer: attr?.referrer ?? document.referrer,
    utm: attr?.utm ?? {},
  };

  let res: Response;
  try {
    res = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: input.type,
        data: input.data,
        consent: {
          privacyAcknowledged: true,
          contactPermission: true,
          marketing: input.consent.marketing,
        },
        source,
      }),
    });
  } catch {
    throw new LeadError(
      "storage_failed",
      "Could not reach the server. Please try again or contact us on WhatsApp.",
    );
  }

  const body = (await res.json().catch(() => ({}))) as {
    lead?: Lead;
    persisted?: boolean;
    storage?: "supabase" | "webhook" | "none";
    error?: string;
    existingId?: string;
  };

  if (res.status === 429) {
    throw new LeadError(
      "rate_limited",
      body.error ?? "You have sent several enquiries in the last hour. Please call or WhatsApp us instead.",
    );
  }

  if (res.status === 409) {
    throw new LeadError(
      "duplicate",
      body.existingId
        ? `${body.error ?? "We already received a similar enquiry recently."} Reference: ${body.existingId}.`
        : body.error ?? "We already received a similar enquiry recently.",
      body.existingId,
    );
  }

  if (!res.ok || !body.lead) {
    throw new LeadError(
      res.status === 400 ? "validation_failed" : "storage_failed",
      body.error ?? "We could not save your enquiry. Please try again or contact us on WhatsApp.",
    );
  }

  if (body.persisted) {
    try {
      const existing = getLeads();
      localStorage.setItem(KEY, JSON.stringify([body.lead, ...existing].slice(0, 20)));
    } catch {
      /* local history cache is best effort */
    }
  }

  return {
    lead: body.lead,
    persisted: Boolean(body.persisted),
    storage: body.storage ?? "none",
  };
}
