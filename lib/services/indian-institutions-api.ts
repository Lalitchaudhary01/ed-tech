import type { CourseCategory, DegreeLevel, IndianInstitution, NormalizedProgramme } from "@/lib/types/institutions";

const DEFAULT_PRIMARY_API = "https://indian-colleges-list.vercel.app";
const DEFAULT_FALLBACK_API = "https://all-india-institutions-data.vercel.app";

export interface RawUpstreamProgramme {
  programme?: string;
  level?: string;
  course?: string;
  availability?: string;
  intake?: string | number;
}

export interface RawUpstreamInstitution {
  aicte_id?: string;
  institute_name?: string;
  address?: string;
  district?: string;
  institution_type?: string;
  state?: string;
  university?: string;
  programmes?: RawUpstreamProgramme[];
}

export interface LiveFetchResult {
  ok: boolean;
  sourceUrl?: string;
  records: IndianInstitution[];
  fallbackUsed: boolean;
  error?: string;
}

export interface DataGovInResult {
  configured: boolean;
  ok: boolean;
  records: Record<string, unknown>[];
  sourceName: string;
  error?: string;
}

function slugify(str: string): string {
  return str
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 76);
}

function titleCase(str: string): string {
  return str
    .trim()
    .toLowerCase()
    .replace(/\b([a-z])/g, (_, ch: string) => ch.toUpperCase())
    .replace(/\b(Iit|Nit|Iiit|Iim|Aiims|Ugc|Aicte|Mba|Mca|Bba|Bca|B\.Tech|M\.Tech|Pgdm)\b/gi, (m) => m.toUpperCase())
    .replace(/\b(Of|And|For|In|The|To|At)\b/g, (m, _, offset: number) => (offset === 0 ? m : m.toLowerCase()));
}

function mapCategory(rawProg?: string, rawCourse?: string): CourseCategory {
  const p = String(rawProg || "").toLowerCase();
  const c = String(rawCourse || "").toLowerCase();
  if (p.includes("engineering") || p.includes("planning")) return "Engineering";
  if (p.includes("management") || p.includes("hotel")) return "Management";
  if (p.includes("computer") || p.includes("mca")) return "Computer Applications";
  if (p.includes("pharmacy") || c.includes("pharm")) return "Pharmacy";
  if (p.includes("design") || p.includes("applied arts")) return "Design";
  if (p.includes("law") || c.includes("llb")) return "Law";
  if (p.includes("agriculture")) return "Agriculture";
  if (p.includes("medical") || p.includes("nursing")) return "Medical and Healthcare";
  return "Other Professional Programmes";
}

function mapLevel(rawLevel?: string): DegreeLevel {
  const l = String(rawLevel || "").toUpperCase();
  if (l.includes("UNDER GRADUATE")) return "Undergraduate";
  if (l.includes("POST GRADUATE CERTIFICATE")) return "Certificate";
  if (l.includes("POST GRADUATE DIPLOMA") || l.includes("DIPLOMA")) return "Diploma";
  if (l.includes("POST GRADUATE") || l.includes("INTEGRATED")) return "Postgraduate";
  if (l.includes("FELLOWSHIP") || l.includes("DOCTORAL")) return "Doctoral";
  return "Professional";
}

function mapMode(rawAvail?: string): string {
  const a = String(rawAvail || "").toUpperCase();
  if (a.includes("ONLINE")) return "Online";
  if (a.includes("DISTANCE")) return "Distance";
  if (a.includes("PART")) return "Part-time / Hybrid";
  return "Full-time Campus";
}

export function normalizeUpstreamRecord(
  row: RawUpstreamInstitution,
  sourceName: string,
  lastVerified = "2025-10-30",
): IndianInstitution | null {
  const rawName = String(row.institute_name || "").trim();
  const rawState = String(row.state || "").trim();
  if (!rawName || !rawState) return null;

  const district = titleCase(row.district || rawState);
  const name = titleCase(rawName);
  const aicteId = row.aicte_id ? String(row.aicte_id).trim() : undefined;
  const slug = slugify(`${rawName}-${district}`) || slugify(aicteId || rawName);
  const t = String(row.institution_type || "").toLowerCase();
  const isUni =
    t.includes("central university") ||
    t.includes("deemed") ||
    t.includes("state government university") ||
    t.includes("state private university");

  const category: IndianInstitution["category"] = t.includes("central university")
    ? "Central Universities"
    : t.includes("deemed")
      ? "Deemed Universities"
      : t.includes("state government university")
        ? "State Universities"
        : t.includes("state private university")
          ? "Private Universities"
          : t.includes("autonomous") || name.toLowerCase().includes("autonomous")
            ? "Autonomous Colleges"
            : t === "government" || t.includes("govt aided")
              ? "Government Colleges"
              : "Private Colleges";

  const progs: NormalizedProgramme[] = [];
  const cats = new Set<CourseCategory>();
  const lvls = new Set<DegreeLevel>();
  const modes = new Set<string>();

  for (const p of row.programmes || []) {
    const pName = titleCase(p.course || p.programme || "");
    if (!pName) continue;
    const cat = mapCategory(p.programme, p.course);
    const lvl = mapLevel(p.level);
    const mode = mapMode(p.availability);
    cats.add(cat);
    lvls.add(lvl);
    modes.add(mode);
    const intakeNum = Number(p.intake);
    progs.push({
      id: `${slug}-${slugify(pName)}-${lvl.toLowerCase()}`,
      name: pName,
      slug: slugify(pName),
      category: cat,
      level: lvl,
      mode,
      specialization: pName,
      ...(Number.isFinite(intakeNum) && intakeNum > 0 ? { intake: intakeNum } : {}),
      lastVerified,
    });
  }

  const parentUniRaw = String(row.university || "").trim();
  const parentUniversity =
    !isUni && parentUniRaw && !/^not applicable$/i.test(parentUniRaw) ? parentUniRaw : undefined;
  const address = row.address ? titleCase(row.address) : undefined;
  const pinMatch = address?.match(/\b([1-8]\d{5})\b/);

  return {
    id: aicteId ? `aicte-${aicteId}` : `inst-${slug}`,
    aicteId,
    name,
    slug,
    entityKind: isUni ? "university" : "college",
    institutionType: row.institution_type || "Recognized Institution",
    category,
    parentUniversity,
    state: rawState,
    stateSlug: slugify(rawState),
    city: district,
    district,
    address,
    pinCode: pinMatch ? pinMatch[1] : undefined,
    recognitionStatus: "AICTE-listed technical institution (verify current academic year approval on aicte-india.org)",
    dataSource: sourceName,
    verificationTier: "third-party-aicte-mirror",
    lastVerified,
    demo: false,
    partner: false,
    modes: modes.size > 0 ? Array.from(modes) : ["On-campus"],
    overview: `${name} is located in ${district}, ${rawState}.${parentUniversity ? ` Affiliated to ${parentUniversity}.` : ""} Technical approval data sourced from ${sourceName}.`,
    programmes: progs,
    courseCategories: Array.from(cats),
    degreeLevels: Array.from(lvls),
  };
}

/**
 * Server-side fetcher for per-state institutions from configured third-party mirror.
 * Enforces a strict 5s timeout and validates JSON array shape; never blocks UI when upstream is down.
 */
export async function fetchLiveStateInstitutions(stateSlug: string): Promise<LiveFetchResult> {
  const configuredPrimary = (process.env.INDIAN_INSTITUTIONS_API_URL || "").trim().replace(/\/$/, "");
  const bases = Array.from(new Set([configuredPrimary || DEFAULT_PRIMARY_API, DEFAULT_FALLBACK_API]));
  const lastErrors: string[] = [];

  for (const base of bases) {
    const url = `${base}/api/institutions/states/${encodeURIComponent(stateSlug)}`;
    try {
      const res = await fetch(url, {
        signal: AbortSignal.timeout(5000),
        next: { revalidate: 86400 },
        headers: { Accept: "application/json" },
      });
      if (!res.ok) {
        lastErrors.push(`${url} HTTP ${res.status}`);
        continue;
      }
      const json = (await res.json()) as { data?: unknown; state?: string };
      if (!Array.isArray(json.data)) {
        lastErrors.push(`${url} invalid schema`);
        continue;
      }

      const seen = new Set<string>();
      const records: IndianInstitution[] = [];
      for (const raw of json.data as RawUpstreamInstitution[]) {
        const norm = normalizeUpstreamRecord(raw, `AICTE Approval Mirror (${new URL(base).hostname})`);
        if (!norm || seen.has(norm.id)) continue;
        seen.add(norm.id);
        records.push(norm);
      }
      return { ok: true, sourceUrl: url, records, fallbackUsed: false };
    } catch (err) {
      lastErrors.push(`${url}: ${err instanceof Error ? err.message : "unknown error"}`);
    }
  }

  return {
    ok: false,
    records: [],
    fallbackUsed: true,
    error: lastErrors.join(" | "),
  };
}

/**
 * Optional server-only adapter for official Data.gov.in OGD APIs.
 * Keeps DATA_GOV_IN_API_KEY strictly on the server and degrades cleanly when unconfigured.
 */
export async function fetchDataGovInRecords(
  limit = 20,
  filters?: Record<string, string>,
): Promise<DataGovInResult> {
  const apiKey = (process.env.DATA_GOV_IN_API_KEY || "").trim();
  const resourceId = (process.env.DATA_GOV_IN_RESOURCE_ID || "").trim();

  if (!apiKey || !resourceId) {
    return {
      configured: false,
      ok: false,
      records: [],
      sourceName: "Data.gov.in Open Government Data (OGD) India",
    };
  }

  const params = new URLSearchParams({
    "api-key": apiKey,
    format: "json",
    limit: String(Math.min(Math.max(1, limit), 100)),
  });
  if (filters) {
    for (const [k, v] of Object.entries(filters)) {
      if (v) params.set(`filters[${k}]`, v);
    }
  }

  try {
    const res = await fetch(`https://api.data.gov.in/resource/${encodeURIComponent(resourceId)}?${params.toString()}`, {
      signal: AbortSignal.timeout(5000),
      next: { revalidate: 86400 },
    });
    if (!res.ok) {
      return {
        configured: true,
        ok: false,
        records: [],
        sourceName: "Data.gov.in Open Government Data (OGD) India",
        error: `OGD API HTTP ${res.status}`,
      };
    }
    const json = (await res.json()) as { records?: Record<string, unknown>[] };
    return {
      configured: true,
      ok: true,
      records: Array.isArray(json.records) ? json.records : [],
      sourceName: "Data.gov.in Open Government Data (OGD) India",
    };
  } catch (err) {
    return {
      configured: true,
      ok: false,
      records: [],
      sourceName: "Data.gov.in Open Government Data (OGD) India",
      error: err instanceof Error ? err.message : "OGD fetch error",
    };
  }
}
