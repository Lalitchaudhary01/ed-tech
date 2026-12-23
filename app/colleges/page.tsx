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
  title: "Explore Indian Colleges — Search by State, District & Course",
  description:
    "Discover thousands of government, autonomous, engineering, management and private colleges across India filtered by state, district and course category.",
  alternates: { canonical: "/colleges" },
};

const pick = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

export default async function CollegesPage({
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
    kind: "college",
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
    return qs ? `/colleges?${qs}` : "/colleges";
  };

  return (
    <>
      <section className="border-b border-line bg-mist">
        <div className="wrap py-12 md:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-emerald">Indian Colleges Directory</p>
          <h1 className="mt-2 text-[34px] font-bold leading-[1.1] text-navy md:text-[48px]">
            Explore colleges in India
          </h1>
          <p className="mt-4 max-w-[64ch] text-[17px] leading-relaxed text-slate">
            Search {result.meta.collegesCount.toLocaleString("en-IN")}+ Indian technical, management, autonomous and government colleges by state, district, parent affiliating university and approved course category.
          </p>
          <p className="mt-5 max-w-[820px] rounded-xl border border-line bg-white px-4 py-3 text-[13px] leading-relaxed text-slate">
            <span className="font-semibold text-navy">Data source notice:</span> College records integrate AICTE-listed technical directory data (mirror snapshot dated <span className="font-medium text-navy">{result.meta.upstreamTimestamp}</span>). Affiliated colleges remain distinct from degree-granting{" "}
            <Link href="/universities" className="font-semibold text-emerald-deep hover:underline">
              Indian universities
            </Link>
            . Confirm current intake seats directly with the college or affiliating university before applying.
          </p>
        </div>
      </section>

      <div className="wrap py-10 md:py-14">
        <Suspense fallback={<div className="min-h-[900px]" />}>
          <InstitutionDirectoryFilters
            kind="college"
            searchPlaceholder="Search by college name, affiliating university, city, district or course (e.g. Pune, Computer Science, PGDM)…"
            facets={result.facets}
            current={{ q, state, district, category, institutionType: "", courseCategory, tier, sort }}
            total={result.total}
          />
        </Suspense>

        {result.items.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-slate/40 px-6 py-14 text-center">
            <h2 className="text-lg font-bold text-navy">No colleges matched your filters</h2>
            <p className="mx-auto mt-2 max-w-[46ch] text-[15px] text-slate">
              Try clearing the district filter or searching by state or course category.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Link href="/colleges" className="btn btn-secondary">Clear filters</Link>
              <EnquiryButton className="btn btn-primary">Ask an Advisor</EnquiryButton>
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
