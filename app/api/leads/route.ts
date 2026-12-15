import { NextRequest, NextResponse } from "next/server";
import { EMAIL_RE, MOBILE_RE, normalizeMobile } from "@/lib/forms";
import type { Lead, LeadType } from "@/lib/leads";
import { persistLead } from "@/lib/leads-server";
import { checkAndMarkDuplicate, checkIpRateLimit, extractClientIp } from "@/lib/rate-limit";

const ALLOWED_TYPES: ReadonlySet<LeadType> = new Set([
  "student",
  "professional",
  "institution",
  "general",
]);

function sanitizeRecord(raw: unknown): Record<string, string> {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const cleaned: Record<string, string> = {};
  for (const [k, v] of Object.entries(raw)) {
    if (typeof v === "string") {
      const trimmed = v.trim().slice(0, 1000);
      if (trimmed) cleaned[k.slice(0, 64)] = trimmed;
    }
  }
  return cleaned;
}

function hasNonEmptyString(val: unknown): boolean {
  return typeof val === "string" && val.trim().length > 0;
}

export async function POST(req: NextRequest) {
  let payload: unknown;
  try {
    payload = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const body = payload as Record<string, unknown>;
  const type = body.type as LeadType;
  if (!ALLOWED_TYPES.has(type)) {
    return NextResponse.json({ error: "Unsupported enquiry type." }, { status: 400 });
  }

  const data = sanitizeRecord(body.data);
  if (
    hasNonEmptyString(body.honeypot) ||
    hasNonEmptyString(body.website) ||
    hasNonEmptyString(body.company_site) ||
    hasNonEmptyString(data.company_site)
  ) {
    return NextResponse.json({ error: "Invalid submission." }, { status: 400 });
  }

  const consentObj =
    body.consent && typeof body.consent === "object" && !Array.isArray(body.consent)
      ? (body.consent as Record<string, unknown>)
      : null;
  if (!consentObj || consentObj.contactPermission !== true || consentObj.privacyAcknowledged !== true) {
    return NextResponse.json({ error: "Contact consent is required." }, { status: 400 });
  }

  const fullName = data.fullName ?? "";
  const mobile = normalizeMobile(data.mobile ?? "");
  const email = data.email ?? "";

  if (fullName.length < 2) {
    return NextResponse.json({ error: "Please enter a valid name." }, { status: 400 });
  }
  if (!MOBILE_RE.test(mobile)) {
    return NextResponse.json({ error: "Please enter a valid 10-digit Indian mobile number." }, { status: 400 });
  }
  data.mobile = mobile;

  if (email && !EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  const ip = extractClientIp(req.headers);
  const rateLimit = await checkIpRateLimit(ip);
  if (rateLimit.limited) {
    return NextResponse.json(
      { error: "You have sent several enquiries in the last hour. Please call or WhatsApp us instead." },
      { status: 429 },
    );
  }

  const nowDate = new Date();
  const leadId = `LD-${nowDate.toISOString().slice(0, 10).replace(/-/g, "")}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;

  const fingerprint = `${mobile.slice(-10)}|${type}|${data.interest ?? data.programme ?? data.institution ?? data.note ?? ""}`;
  const dedupe = await checkAndMarkDuplicate(fingerprint, leadId);
  if (dedupe.duplicate) {
    return NextResponse.json(
      {
        error: "We already received a similar enquiry from this number recently.",
        duplicate: true,
        existingId: dedupe.existingId,
      },
      { status: 409 },
    );
  }

  const sourceObj =
    body.source && typeof body.source === "object" && !Array.isArray(body.source)
      ? (body.source as Record<string, unknown>)
      : {};

  const lead: Lead = {
    id: leadId,
    createdAt: nowDate.toISOString(),
    type,
    status: "New",
    source: {
      page: typeof sourceObj.page === "string" ? sourceObj.page.slice(0, 200) : "/",
      referrer: typeof sourceObj.referrer === "string" ? sourceObj.referrer.slice(0, 200) : "",
      utm: sanitizeRecord(sourceObj.utm),
    },
    consent: {
      privacyAcknowledged: true,
      contactPermission: true,
      marketing: Boolean(consentObj.marketing),
      recordedAt: nowDate.toISOString(),
    },
    data,
  };

  const persistence = await persistLead(lead);

  return NextResponse.json(
    {
      lead,
      persisted: persistence.persisted,
      storage: persistence.storage,
      rateLimitBackend: rateLimit.backend,
    },
    { status: 201 },
  );
}
