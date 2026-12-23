import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { queryInstitutions } from "@/lib/services/institutions-store";
import InstitutionCard from "@/components/directory/InstitutionCard";
import InstitutionDirectoryFilters from "@/components/directory/InstitutionDirectoryFilters";
import { Pagination } from "@/components/ui";
import EnquiryButton from "@/components/forms/EnquiryButton";
import type { VerificationTier } from "@/lib/types/institutions";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Explore Indian Universities — Central, State, Private & Deemed Directory",
  description:
    "Search and compare Indian Central, State, Private, Deemed and Open Universities across all states & UTs with transparent official verification and source tracking.",
  alternates: { canonical: "/universities" },
};

const pick = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

export default async function UniversitiesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const q = pick(sp.q);
  const state = pick(sp.state);
  const district = pick(sp.district);
  const category = pick(sp.category);
  const courseCategory = pick(sp.courseCategory);
  const tierRaw = pick(sp.tier);
  const tier: VerificationTier | "all" =
    tierRaw === "official-verified" || tierRaw === "third-party-aicte-mirror" ? tierRaw : "all";
  const sortRaw = pick(sp.sort);
  const sort = sortRaw === "name" || sortRaw === "programmes" ? sortRaw : "priority";
  const page = Math.max(1, Number(pick(sp.page)) || 1);

  const result = queryInstitutions({
    kind: "university",
    q,
    state,
    district,
    category,
    courseCategory,
    verificationTier: tier,
    includeDemo: false,
    sort,
    page,
    limit: 18,
  });

  const hrefFor = (nextPage: number) => {
    const p = new URLSearchParams();
    if (q) p.set("q", q);
    if (state) p.set("state", state);
    if (district) p.set("district", district);
    if (category) p.set("category", category);
    if (courseCategory) p.set("courseCategory", courseCategory);
    if (tier !== "all") p.set("tier", tier);
    if (sort !== "priority") p.set("sort", sort);
    if (nextPage > 1) p.set("page", String(nextPage));
    const qs = p.toString();
    return qs ? `/universities?${qs}` : "/universities";
  };

  return (
    <>
      <section className="border-b border-line bg-mist">
        <div className="wrap py-12 md:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-emerald">Indian Universities Directory</p>
          <h1 className="mt-2 text-[34px] font-bold leading-[1.1] text-navy md:text-[48px]">
            Explore Indian universities
          </h1>
          <p className="mt-4 max-w-[64ch] text-[17px] leading-relaxed text-slate">
            Browse Central, State, Private, Deemed and Open universities across {result.facets.states.length} Indian states and union territories. Official university websites and third-party AICTE approval records are clearly badged. Looking for affiliated or standalone colleges?{" "}
            <Link href="/colleges" className="font-semibold text-emerald-deep underline">
              Explore {result.meta.collegesCount.toLocaleString("en-IN")}+ Indian Colleges →
            </Link>
          </p>
          <p className="mt-5 rounded-xl border border-line bg-white px-4 py-3 text-[13px] leading-relaxed text-slate max-w-[780px]">
            <span className="font-semibold text-navy">Source &amp; freshness:</span> Curated university profiles are verified directly against official domains; AICTE technical university records reflect snapshot data dated <span className="font-medium text-navy">{result.meta.upstreamTimestamp}</span>. No institution is shown as an Official Partner without a written agreement.
          </p>
        </div>
      </section>

      <div className="wrap py-10 md:py-14">
        <Suspense fallback={<div className="min-h-[900px]" />}>
          <InstitutionDirectoryFilters
            kind="university"
            searchPlaceholder="Search by university name, city, district, state or approved course (e.g. Delhi, IIT, MBA, B.Tech)…"
            facets={result.facets}
            current={{ q, state, district, category, institutionType: "", courseCategory, tier, sort }}
            total={result.total}
          />
        </Suspense>

        {result.items.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-slate/40 px-6 py-14 text-center">
            <h2 className="text-lg font-bold text-navy">No Indian universities match these filters</h2>
            <p className="mx-auto mt-2 max-w-[46ch] text-[15px] text-slate">
              Try broadening your search, exploring colleges instead, or asking an advisor to help shortlist universities in your state.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Link href="/universities" className="btn btn-secondary">Clear filters</Link>
              <Link href="/colleges" className="btn btn-secondary">Browse Indian Colleges</Link>
              <EnquiryButton className="btn btn-primary">Get Free Guidance</EnquiryButton>
            </div>
          </div>
        ) : (
          <>
            <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {result.items.map((item) => (
                <InstitutionCard key={item.id} item={item} />
              ))}
            </div>
            <Pagination page={result.page} pages={result.totalPages} hrefFor={hrefFor} />
          </>
        )}
      </div>
    </>
  );
}
