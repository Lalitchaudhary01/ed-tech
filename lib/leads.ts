// Data-access layer for enquiries.
// DEMO ONLY: leads are stored in this browser's localStorage so the prototype works
// without a backend. To go live, replace `saveLead` with a POST to a server route that
// validates, rate limits and writes to the database (and notifies the team).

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
    return JSON.parse(sessionStorage.getItem(ATTR) ?? "null") as { landing: string; referrer: string; utm: Record<string, string> } | null;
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

const RATE_LIMIT = { max: 5, windowMs: 60 * 60 * 1000 };

export class LeadError extends Error {
  constructor(public code: "rate_limited" | "storage_failed", message: string) {
    super(message);
  }
}

export async function saveLead(input: {
  type: LeadType;
  data: Record<string, string>;
  consent: { marketing: boolean };
}): Promise<Lead> {
  await new Promise((r) => setTimeout(r, 600)); // mimic network latency so loading states are real
  const existing = getLeads();
  const recent = existing.filter((l) => Date.now() - new Date(l.createdAt).getTime() < RATE_LIMIT.windowMs);
  if (recent.length >= RATE_LIMIT.max) {
    throw new LeadError("rate_limited", "You have sent several enquiries in the last hour. Please call or WhatsApp us instead.");
  }
  const attr = readAttribution();
  const now = new Date();
  const lead: Lead = {
    id: `LD-${now.toISOString().slice(0, 10).replace(/-/g, "")}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
    createdAt: now.toISOString(),
    type: input.type,
    status: "New",
    source: { page: window.location.pathname, referrer: attr?.referrer ?? document.referrer, utm: attr?.utm ?? {} },
    consent: { privacyAcknowledged: true, contactPermission: true, marketing: input.consent.marketing, recordedAt: now.toISOString() },
    data: input.data,
  };
  try {
    localStorage.setItem(KEY, JSON.stringify([lead, ...existing]));
  } catch {
    throw new LeadError("storage_failed", "We could not save your enquiry. Please try again or contact us on WhatsApp.");
  }
  return lead;
}
