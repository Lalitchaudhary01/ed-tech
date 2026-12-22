import type { Lead } from "./leads";

export type StorageBackend = "supabase" | "webhook" | "none";

export interface LeadPersistenceResult {
  persisted: boolean;
  storage: StorageBackend;
}

export interface NormalizedLeadRow {
  id: string;
  status: "New";
  enquiry_type: Lead["type"];
  full_name: string;
  mobile: string;
  email: string | null;
  course_interest: string | null;
  university_interest: string | null;
  study_destination: string | null;
  current_qualification: string | null;
  message: string | null;
  consent_privacy: boolean;
  consent_contact: boolean;
  consent_marketing: boolean;
  consent_recorded_at: string;
  source_page: string;
  referrer: string;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  raw_data: Record<string, string>;
  created_at: string;
}

export function normalizeLeadForStorage(lead: Lead): NormalizedLeadRow {
  const d = lead.data;
  const courseInterest =
    d.interest || d.programme || d.programmes || d.note || d.topic || null;
  const universityInterest = d.institution || null;
  const studyDestination = d.destination || null;
  const currentQualification = d.qualification || d.stage || d.experience || null;
  const message = d.message || d.note || null;

  return {
    id: lead.id,
    status: lead.status,
    enquiry_type: lead.type,
    full_name: d.fullName ?? "",
    mobile: d.mobile ?? "",
    email: d.email || null,
    course_interest: courseInterest,
    university_interest: universityInterest,
    study_destination: studyDestination,
    current_qualification: currentQualification,
    message,
    consent_privacy: lead.consent.privacyAcknowledged,
    consent_contact: lead.consent.contactPermission,
    consent_marketing: lead.consent.marketing,
    consent_recorded_at: lead.consent.recordedAt,
    source_page: lead.source.page,
    referrer: lead.source.referrer,
    utm_source: lead.source.utm.utm_source || null,
    utm_medium: lead.source.utm.utm_medium || null,
    utm_campaign: lead.source.utm.utm_campaign || null,
    raw_data: d,
    created_at: lead.createdAt,
  };
}

export async function persistLead(lead: Lead): Promise<LeadPersistenceResult> {
  const supabaseUrl = (process.env.SUPABASE_URL ?? "").trim().replace(/\/$/, "");
  const supabaseKey = (process.env.SUPABASE_SERVICE_ROLE_KEY ?? "").trim();

  if (supabaseUrl && supabaseKey) {
    try {
      const row = normalizeLeadForStorage(lead);
      const res = await fetch(`${supabaseUrl}/rest/v1/leads`, {
        method: "POST",
        headers: {
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify(row),
        signal: AbortSignal.timeout(5000),
      });
      if (res.ok) {
        return { persisted: true, storage: "supabase" };
      }
      console.error("[leads] Supabase persistence failed with status", res.status);
    } catch {
      console.error("[leads] Supabase persistence request errored");
    }
  }

  const webhookUrl = (process.env.LEAD_WEBHOOK_URL ?? "").trim();
  const webhookSecret = (process.env.LEAD_WEBHOOK_SECRET ?? "").trim();

  if (webhookUrl) {
    try {
      const headers: Record<string, string> = { "Content-Type": "application/json" };
      if (webhookSecret) {
        headers.Authorization = `Bearer ${webhookSecret}`;
      }
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers,
        body: JSON.stringify({
          lead,
          normalized: normalizeLeadForStorage(lead),
        }),
        signal: AbortSignal.timeout(5000),
      });
      if (res.ok) {
        return { persisted: true, storage: "webhook" };
      }
      console.error("[leads] Webhook forwarding failed with status", res.status);
    } catch {
      console.error("[leads] Webhook forwarding request errored");
    }
  }

  return { persisted: false, storage: "none" };
}
