import snapshotJson from "@/lib/data/generated/indian-institutions-snapshot.json";
import { universities as curatedUniversities, type University } from "@/lib/data/universities";
import type {
  CourseCategory,
  DegreeLevel,
  IndianInstitution,
  InstitutionCategory,
  InstitutionEntityKind,
  NormalizedProgramme,
  SyncMeta,
  VerificationTier,
} from "@/lib/types/institutions";

type CompactProgTuple = [string, CourseCategory, DegreeLevel, string, number];

interface CompactSnapshotRecord {
  id: string;
  aicteId?: string;
  name: string;
  slug: string;
  k: "u" | "c";
  t: string;
  cat: InstitutionCategory;
  pu?: string;
  st: string;
  sts: string;
  dt: string;
  addr?: string;
  pin?: string;
  p: CompactProgTuple[];
}

interface SnapshotPayload {
  meta: SyncMeta;
  records: CompactSnapshotRecord[];
}

export interface StateSummary {
  name: string;
  slug: string;
  universityCount: number;
  collegeCount: number;
  verifiedCount: number;
  totalCount: number;
  topCategories: Array<{ category: string; count: number }>;
  courseCategories: CourseCategory[];
}

export interface InstitutionQueryParams {
  kind?: InstitutionEntityKind | "all";
  q?: string;
  state?: string;
  district?: string;
  category?: string;
  institutionType?: string;
  courseCategory?: string;
  level?: string;
  mode?: string;
  verificationTier?: VerificationTier | "all";
  includeDemo?: boolean;
  sort?: "priority" | "name" | "programmes";
  page?: number;
  limit?: number;
}

export interface InstitutionQueryResult {
  items: IndianInstitution[];
  total: number;
  page: number;
  totalPages: number;
  limit: number;
  meta: SyncMeta;
  facets: {
    states: string[];
    districts: string[];
    categories: string[];
    institutionTypes: string[];
    courseCategories: string[];
  };
}

function slugify(str: string): string {
  return str
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 76);
}

function mapCuratedCategory(u: University): InstitutionCategory {
  if (u.type === "Central university") return "Central Universities";
  if (u.type === "State university") return "State Universities";
  if (u.type === "Deemed university") return "Deemed Universities";
  if (u.type === "Open / distance university" || u.type === "Online university") return "Open & Online Universities";
  if (u.type === "Autonomous college") return "Autonomous Colleges";
  if (u.type === "Private institute") return "Management Institutes";
  return "Private Universities";
}

function mapCuratedToNormalized(u: University): IndianInstitution {
  const isCollege = u.type === "Autonomous college";
  return {
    id: `curated-${u.slug}`,
    name: u.name,
    slug: u.slug,
    entityKind: isCollege ? "college" : "university",
    institutionType: u.type,
    category: mapCuratedCategory(u),
    state: u.state,
    stateSlug: slugify(u.state),
    city: u.city,
    district: u.city,
    websiteUrl: u.websiteUrl,
    admissionsUrl: u.admissionsUrl,
    logoUrl: u.logoUrl,
    establishedYear: u.establishedYear,
    recognitionStatus: u.accreditations?.[0]?.status ?? (u.demo ? "Development placeholder record" : "Officially verified Indian higher education institution"),
    dataSource: u.demo ? "Yuktaro Demo Placeholder" : "Official University Website / Statutory Registry",
    verificationTier: u.demo ? "demo" : "official-verified",
    lastVerified: u.verifiedOn || "2026-12-23",
    demo: u.demo,
    partner: u.partner,
    modes: u.modes,
    overview: u.overview,
    programmes: [],
    courseCategories: [],
    degreeLevels: [],
  };
}

interface StoreIndex {
  all: IndianInstitution[];
  bySlug: Map<string, IndianInstitution>;
  byNameNormalized: Map<string, IndianInstitution>;
  stateSummaries: StateSummary[];
  byStateSlug: Map<string, StateSummary>;
  meta: SyncMeta;
}

let cachedStore: StoreIndex | null = null;

function expandCompactRecord(raw: CompactSnapshotRecord, meta: SyncMeta, universitySlugLookup: Map<string, string>): IndianInstitution {
  const programmes: NormalizedProgramme[] = raw.p.map(([pName, cat, lvl, mode, intake], idx) => ({
    id: `${raw.slug}-p-${idx}`,
    name: pName,
    slug: slugify(pName),
    category: cat,
    level: lvl,
    mode,
    specialization: pName,
    ...(intake > 0 ? { intake } : {}),
    lastVerified: meta.upstreamTimestamp,
  }));

  const cats = Array.from(new Set(programmes.map((p) => p.category)));
  const lvls = Array.from(new Set(programmes.map((p) => p.level)));
  const modes = Array.from(new Set(programmes.map((p) => p.mode)));
  const puKey = raw.pu ? raw.pu.toLowerCase().replace(/[^a-z0-9]/g, "") : "";
  const parentUniversitySlug = puKey ? universitySlugLookup.get(puKey) : undefined;

  return {
    id: raw.id,
    aicteId: raw.aicteId,
    name: raw.name,
    slug: raw.slug,
    entityKind: raw.k === "u" ? "university" : "college",
    institutionType: raw.t,
    category: raw.cat,
    parentUniversity: raw.pu,
    parentUniversitySlug,
    state: raw.st,
    stateSlug: raw.sts,
    city: raw.dt,
    district: raw.dt,
    address: raw.addr,
    pinCode: raw.pin,
    recognitionStatus: "AICTE-approved technical listing (confirm current academic year approval on aicte-india.org)",
    dataSource: meta.sourceName,
    verificationTier: "third-party-aicte-mirror",
    lastVerified: meta.upstreamTimestamp,
    demo: false,
    partner: false,
    modes: modes.length > 0 ? modes : ["On-campus"],
    overview: `${raw.name} is a ${raw.t.toLowerCase()} institution in ${raw.dt}, ${raw.st}.${raw.pu ? ` Affiliated to ${raw.pu}.` : ""} Listed with ${programmes.length} approved technical programme${programmes.length === 1 ? "" : "s"}.`,
    programmes,
    courseCategories: cats,
    degreeLevels: lvls,
  };
}

function getStore(): StoreIndex {
  if (cachedStore) return cachedStore;

  const payload = snapshotJson as unknown as SnapshotPayload;
  const meta = payload.meta;
  const all: IndianInstitution[] = [];
  const bySlug = new Map<string, IndianInstitution>();
  const byNameNormalized = new Map<string, IndianInstitution>();
  const universitySlugLookup = new Map<string, string>();

  // 1. Seed curated verified Indian universities & demo placeholders first
  for (const cu of curatedUniversities) {
    const item = mapCuratedToNormalized(cu);
    all.push(item);
    bySlug.set(item.slug, item);
    const normKey = item.name.toLowerCase().replace(/\([^)]*\)/g, "").replace(/[^a-z0-9]/g, "");
    byNameNormalized.set(`${normKey}|${item.stateSlug}`, item);
    if (item.entityKind === "university" && !item.demo) {
      universitySlugLookup.set(normKey, item.slug);
    }
  }

  // Register AICTE universities for parent-university slug matching
  for (const rec of payload.records) {
    if (rec.k === "u") {
      const normKey = rec.name.toLowerCase().replace(/[^a-z0-9]/g, "");
      if (!universitySlugLookup.has(normKey)) {
        universitySlugLookup.set(normKey, rec.slug);
      }
    }
  }

  // 2. Merge deduplicated snapshot records (preserving curated official-verified priority)
  for (const rec of payload.records) {
    const normKey = rec.name.toLowerCase().replace(/[^a-z0-9]/g, "");
    const existing = byNameNormalized.get(`${normKey}|${rec.sts}`);
    if (existing && !existing.demo) {
      // Enrich existing verified university with AICTE programmes & ID without downgrading tier
      const expanded = expandCompactRecord(rec, meta, universitySlugLookup);
      if (!existing.aicteId && expanded.aicteId) existing.aicteId = expanded.aicteId;
      if (!existing.address && expanded.address) existing.address = expanded.address;
      if (existing.programmes.length === 0 && expanded.programmes.length > 0) {
        existing.programmes = expanded.programmes;
        existing.courseCategories = expanded.courseCategories;
        existing.degreeLevels = expanded.degreeLevels;
      }
      continue;
    }

    const item = expandCompactRecord(rec, meta, universitySlugLookup);
    if (bySlug.has(item.slug)) {
      item.slug = `${item.slug}-${item.id.slice(-4)}`;
    }
    all.push(item);
    bySlug.set(item.slug, item);
    byNameNormalized.set(`${normKey}|${item.stateSlug}`, item);
  }

  // 3. Build state summaries
  const stateBuckets = new Map<string, IndianInstitution[]>();
  for (const inst of all) {
    if (inst.demo) continue;
    const arr = stateBuckets.get(inst.stateSlug) || [];
    arr.push(inst);
    stateBuckets.set(inst.stateSlug, arr);
  }

  const stateSummaries: StateSummary[] = [];
  const byStateSlug = new Map<string, StateSummary>();

  for (const [sts, list] of stateBuckets.entries()) {
    const catCount = new Map<string, number>();
    const courseCats = new Set<CourseCategory>();
    let uniC = 0;
    let colC = 0;
    let verC = 0;
    for (const item of list) {
      if (item.entityKind === "university") uniC++;
      else colC++;
      if (item.verificationTier === "official-verified") verC++;
      catCount.set(item.category, (catCount.get(item.category) || 0) + 1);
      item.courseCategories.forEach((cc) => courseCats.add(cc));
    }
    const summary: StateSummary = {
      name: list[0].state,
      slug: sts,
      universityCount: uniC,
      collegeCount: colC,
      verifiedCount: verC,
      totalCount: list.length,
      topCategories: Array.from(catCount.entries())
        .map(([category, count]) => ({ category, count }))
        .sort((a, b) => b.count - a.count),
      courseCategories: Array.from(courseCats),
    };
    stateSummaries.push(summary);
    byStateSlug.set(sts, summary);
  }

  stateSummaries.sort((a, b) => b.totalCount - a.totalCount);

  cachedStore = {
    all,
    bySlug,
    byNameNormalized,
    stateSummaries,
    byStateSlug,
    meta: {
      ...meta,
      universitiesCount: all.filter((x) => x.entityKind === "university" && !x.demo).length,
      collegesCount: all.filter((x) => x.entityKind === "college" && !x.demo).length,
      deduplicatedCount: all.filter((x) => !x.demo).length,
      statesCount: stateSummaries.length,
    },
  };
  return cachedStore;
}

export function getStoreMeta(): SyncMeta {
  return getStore().meta;
}

export function getAllIndianStatesSummary(): StateSummary[] {
  return getStore().stateSummaries;
}

export function getStateSummary(stateSlug: string): StateSummary | undefined {
  return getStore().byStateSlug.get(stateSlug);
}

export function getNormalizedInstitutionBySlug(slug: string): IndianInstitution | undefined {
  return getStore().bySlug.get(slug);
}

export function getAffiliatedColleges(universityName: string, limit = 12): { total: number; items: IndianInstitution[] } {
  const needle = universityName.toLowerCase().replace(/[^a-z0-9]/g, "");
  if (!needle) return { total: 0, items: [] };
  const matches = getStore().all.filter(
    (x) =>
      x.entityKind === "college" &&
      x.parentUniversity &&
      x.parentUniversity.toLowerCase().replace(/[^a-z0-9]/g, "").includes(needle),
  );
  return { total: matches.length, items: matches.slice(0, limit) };
}

export function queryInstitutions(params: InstitutionQueryParams): InstitutionQueryResult {
  const store = getStore();
  const limit = Math.min(Math.max(1, params.limit ?? 18), 40);
  const qTerms = (params.q ?? "")
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);

  const stateMatchedPool = store.all.filter((item) => {
    if (!params.includeDemo && item.demo) return false;
    if (params.kind && params.kind !== "all" && item.entityKind !== params.kind) return false;
    if (params.state && item.state !== params.state && item.stateSlug !== params.state) return false;
    return true;
  });

  const districts = Array.from(new Set(stateMatchedPool.map((i) => i.district))).sort();
  const allKindPool = store.all.filter(
    (item) => (params.includeDemo || !item.demo) && (!params.kind || params.kind === "all" || item.entityKind === params.kind),
  );

  const filtered = stateMatchedPool.filter((item) => {
    if (params.district && item.district !== params.district) return false;
    if (params.category && item.category !== params.category) return false;
    if (params.institutionType && item.institutionType !== params.institutionType) return false;
    if (params.verificationTier && params.verificationTier !== "all" && item.verificationTier !== params.verificationTier) return false;
    if (params.courseCategory && !item.courseCategories.includes(params.courseCategory as CourseCategory)) return false;
    if (params.level && !item.degreeLevels.includes(params.level as DegreeLevel)) return false;
    if (params.mode && !item.modes.some((m) => m.toLowerCase().includes(params.mode!.toLowerCase()))) return false;

    if (qTerms.length > 0) {
      const hay = `${item.name} ${item.city} ${item.district} ${item.state} ${item.category} ${item.parentUniversity ?? ""} ${item.programmes.slice(0, 12).map((p) => p.name).join(" ")}`.toLowerCase();
      if (!qTerms.every((t) => hay.includes(t))) return false;
    }
    return true;
  });

  const tierRank = (tier: VerificationTier) =>
    tier === "official-verified" ? 0 : tier === "third-party-aicte-mirror" ? 1 : 2;

  const sortMode = params.sort ?? "priority";
  filtered.sort((a, b) => {
    if (sortMode === "name") return a.name.localeCompare(b.name);
    if (sortMode === "programmes") return b.programmes.length - a.programmes.length || a.name.localeCompare(b.name);
    return tierRank(a.verificationTier) - tierRank(b.verificationTier) || b.programmes.length - a.programmes.length || a.name.localeCompare(b.name);
  });

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const page = Math.min(Math.max(1, params.page ?? 1), totalPages);
  const items = filtered.slice((page - 1) * limit, page * limit);

  return {
    items,
    total,
    page,
    totalPages,
    limit,
    meta: store.meta,
    facets: {
      states: Array.from(new Set(allKindPool.map((i) => i.state))).sort(),
      districts,
      categories: Array.from(new Set(allKindPool.map((i) => i.category))).sort(),
      institutionTypes: Array.from(new Set(allKindPool.map((i) => i.institutionType))).sort(),
      courseCategories: Array.from(new Set(allKindPool.flatMap((i) => i.courseCategories))).sort(),
    },
  };
}

export function getInstitutionsOfferingCourseKeywords(keywords: string[], limit = 12): { total: number; items: IndianInstitution[] } {
  const needles = keywords.map((k) => k.toLowerCase()).filter(Boolean);
  if (needles.length === 0) return { total: 0, items: [] };
  const matches = getStore().all.filter(
    (inst) =>
      !inst.demo &&
      inst.programmes.some((p) => needles.some((k) => p.name.toLowerCase().includes(k) || p.category.toLowerCase().includes(k))),
  );
  return { total: matches.length, items: matches.slice(0, limit) };
}
