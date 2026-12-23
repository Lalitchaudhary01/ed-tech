import { NextRequest, NextResponse } from "next/server";
import { queryInstitutions } from "@/lib/services/institutions-store";
import type { InstitutionEntityKind, VerificationTier } from "@/lib/types/institutions";

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const kindParam = sp.get("kind");
  const kind: InstitutionEntityKind | "all" =
    kindParam === "university" || kindParam === "college" ? kindParam : "all";

  const tierParam = sp.get("tier");
  const verificationTier: VerificationTier | "all" =
    tierParam === "official-verified" || tierParam === "third-party-aicte-mirror" || tierParam === "demo"
      ? tierParam
      : "all";

  const sortParam = sp.get("sort");
  const sort = sortParam === "name" || sortParam === "programmes" ? sortParam : "priority";

  const page = Math.max(1, Number(sp.get("page") ?? 1) || 1);
  const limit = Math.min(40, Math.max(1, Number(sp.get("limit") ?? 18) || 18));

  const res = queryInstitutions({
    kind,
    q: sp.get("q") ?? undefined,
    state: sp.get("state") ?? undefined,
    district: sp.get("district") ?? undefined,
    category: sp.get("category") ?? undefined,
    institutionType: sp.get("institutionType") ?? undefined,
    courseCategory: sp.get("courseCategory") ?? undefined,
    level: sp.get("level") ?? undefined,
    mode: sp.get("mode") ?? undefined,
    verificationTier,
    includeDemo: sp.get("includeDemo") === "true",
    sort,
    page,
    limit,
  });

  // Compact payload per item (cap programmes preview to 4 for fast API transmission)
  const items = res.items.map((item) => ({
    id: item.id,
    slug: item.slug,
    name: item.name,
    entityKind: item.entityKind,
    category: item.category,
    institutionType: item.institutionType,
    parentUniversity: item.parentUniversity,
    state: item.state,
    stateSlug: item.stateSlug,
    district: item.district,
    city: item.city,
    websiteUrl: item.websiteUrl,
    verificationTier: item.verificationTier,
    dataSource: item.dataSource,
    lastVerified: item.lastVerified,
    modes: item.modes,
    programmesCount: item.programmes.length,
    sampleProgrammes: item.programmes.slice(0, 4).map((p) => p.name),
    courseCategories: item.courseCategories,
    degreeLevels: item.degreeLevels,
  }));

  return NextResponse.json({
    items,
    total: res.total,
    page: res.page,
    totalPages: res.totalPages,
    limit: res.limit,
    meta: {
      syncedAt: res.meta.syncedAt,
      upstreamTimestamp: res.meta.upstreamTimestamp,
      sourceName: res.meta.sourceName,
    },
  });
}
