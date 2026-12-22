"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { BookOpen, Search, SlidersHorizontal, X } from "lucide-react";
import { courses, courseLocations } from "@/lib/data/courses";
import { disciplines, durationBuckets, levels, modes } from "@/lib/data/categories";
import { articles } from "@/lib/data/content";
import { countries, universities } from "@/lib/data/universities";
import { trackEvent } from "@/lib/analytics";
import { CourseCard, Pagination } from "@/components/ui";
import EnquiryButton from "@/components/forms/EnquiryButton";

const PAGE_SIZE = 9;
const FILTER_KEYS = ["level", "discipline", "mode", "country", "specialisation", "university", "duration", "location"] as const;
type FilterKey = (typeof FILTER_KEYS)[number];
const ALL_LOCATIONS = Array.from(new Set(courses.flatMap(courseLocations))).sort();
const ALL_SPECIALISATIONS = Array.from(new Set(courses.flatMap((c) => c.specialisations ?? []))).sort();
const COURSE_COUNTRIES_BY_SLUG = new Map(
  courses.map((c) => [
    c.slug,
    Array.from(
      new Set(
        c.universities
          .map((uSlug) => universities.find((u) => u.slug === uSlug)?.country)
          .filter(Boolean) as string[],
      ),
    ),
  ]),
);

const COURSE_CATEGORY_TABS: ReadonlyArray<{ id: string; label: string }> = [
  { id: "", label: "All Programmes" },
  { id: "mba", label: "MBA" },
  { id: "bba", label: "BBA" },
  { id: "bca", label: "BCA" },
  { id: "btech", label: "B.Tech" },
  { id: "mca", label: "MCA" },
  { id: "mtech", label: "M.Tech" },
  { id: "msc", label: "MSc" },
  { id: "ms", label: "MS" },
  { id: "exec-mba", label: "Executive MBA" },
  { id: "cert", label: "Professional Certifications" },
];

function matchesCourseCategory(c: (typeof courses)[number], categoryId: string): boolean {
  const title = c.title.toLowerCase();
  switch (categoryId) {
    case "mba":
      return title.includes("mba");
    case "bba":
      return title.includes("bba");
    case "bca":
      return title.includes("bca");
    case "btech":
      return title.includes("b.tech");
    case "mca":
      return title.includes("mca");
    case "mtech":
      return title.includes("m.tech");
    case "msc":
      return title.includes("m.sc") || title.includes("msc");
    case "ms":
      return title.startsWith("ms ") || title.includes(" ms ");
    case "exec-mba":
      return c.level === "Executive programme" || title.includes("executive");
    case "cert":
      return c.discipline === "professional-programmes" || c.level === "Certificate" || c.level === "Diploma";
    default:
      return true;
  }
}

export default function CourseExplorer() {
  const sp = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const q = sp.get("q") ?? "";
  const category = sp.get("category") ?? "";
  const sort = sp.get("sort") ?? "relevance";
  const page = Math.max(1, Number(sp.get("page") ?? 1) || 1);
  const f = Object.fromEntries(FILTER_KEYS.map((k) => [k, sp.get(k) ?? ""])) as Record<FilterKey, string>;

  const [qInput, setQInput] = useState(q);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    setQInput(q);
  }, [q]);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  useEffect(() => () => clearTimeout(debounceRef.current), []);

  const buildHref = (patch: Record<string, string | null>) => {
    const p = new URLSearchParams(sp.toString());
    Object.entries(patch).forEach(([k, v]) => (v ? p.set(k, v) : p.delete(k)));
    if (!("page" in patch)) p.delete("page");
    const s = p.toString();
    return s ? `${pathname}?${s}` : pathname;
  };

  const update = (patch: Record<string, string | null>) => router.replace(buildHref(patch), { scroll: false });

  const handleSearchChange = (value: string) => {
    setQInput(value);
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      const trimmed = value.trim();
      if (trimmed) {
        trackEvent("course_search", { query: trimmed });
      }
      update({ q: trimmed || null });
    }, 250);
  };

  const clearFilters = () => {
    clearTimeout(debounceRef.current);
    setQInput("");
    router.replace(pathname, { scroll: false });
  };

  const results = useMemo(() => {
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    const dur = durationBuckets.find((d) => d.id === f.duration);
    const score = (c: (typeof courses)[number]) => {
      if (!terms.length) return c.featured ? 1 : 0;
      const title = c.title.toLowerCase();
      const hay = `${title} ${c.overview} ${c.level} ${c.discipline.replace(/-/g, " ")} ${c.modes.join(" ")} ${(c.specialisations ?? []).join(" ")}`.toLowerCase();
      if (!terms.every((t) => hay.includes(t))) return -1;
      return terms.reduce((s, t) => s + (title.includes(t) ? 3 : 1), 0);
    };

    const filtered = courses
      .map((c) => ({ c, s: score(c) }))
      .filter(({ c, s }) => {
        if (s < 0) return false;
        if (category && !matchesCourseCategory(c, category)) return false;
        if (f.level && c.level !== f.level) return false;
        if (
          f.discipline === "online-distance"
            ? !(c.modes.includes("Online") || c.modes.includes("Distance"))
            : f.discipline && c.discipline !== f.discipline
        ) {
          return false;
        }
        if (f.mode && !c.modes.includes(f.mode as never)) return false;
        if (f.country && !(COURSE_COUNTRIES_BY_SLUG.get(c.slug) ?? []).includes(f.country)) return false;
        if (f.specialisation && !(c.specialisations ?? []).includes(f.specialisation)) return false;
        if (f.university && !c.universities.includes(f.university)) return false;
        if (dur && !dur.test(c.months)) return false;
        if (f.location && !courseLocations(c).includes(f.location)) return false;
        return true;
      });

    if (sort === "duration-asc") filtered.sort((a, b) => a.c.months - b.c.months);
    else if (sort === "duration-desc") filtered.sort((a, b) => b.c.months - a.c.months);
    else if (sort === "name") filtered.sort((a, b) => a.c.title.localeCompare(b.c.title));
    else filtered.sort((a, b) => b.s - a.s);

    return filtered.map((x) => x.c);
  }, [q, category, sort, f.level, f.discipline, f.mode, f.country, f.specialisation, f.university, f.duration, f.location]);

  const pages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const cur = Math.min(page, pages);
  const shown = results.slice((cur - 1) * PAGE_SIZE, cur * PAGE_SIZE);
  const activeCount = FILTER_KEYS.filter((k) => f[k]).length + (q ? 1 : 0) + (category ? 1 : 0);

  const FilterGroup = ({ k, title, options }: { k: FilterKey; title: string; options: { value: string; label: string }[] }) => (
    <fieldset className="border-b border-line py-5 first:pt-0">
      <legend className="mb-3 text-sm font-semibold text-navy">{title}</legend>
      <div className="space-y-1">
        {[{ value: "", label: "Any" }, ...options].map((o) => (
          <label key={o.value} className="flex min-h-9 cursor-pointer items-center gap-2.5 text-[15px] text-ink">
            <input
              type="radio"
              name={`f-${k}`}
              checked={f[k] === o.value}
              onChange={() => update({ [k]: o.value || null })}
              className="h-4 w-4 accent-[#238B68]"
            />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  );

  const filterPanel = (
    <div>
      <FilterGroup k="level" title="Degree level" options={levels.map((l) => ({ value: l, label: l }))} />
      <FilterGroup k="mode" title="Study mode" options={modes.map((m) => ({ value: m, label: m }))} />
      <FilterGroup k="country" title="Country" options={countries.map((cty) => ({ value: cty, label: cty }))} />
      <fieldset className="border-b border-line py-5">
        <label htmlFor="f-specialisation-select" className="mb-2 block text-sm font-semibold text-navy">
          Specialisation
        </label>
        <select
          id="f-specialisation-select"
          value={f.specialisation}
          onChange={(e) => update({ specialisation: e.target.value || null })}
          className="field-input text-sm"
        >
          <option value="">Any specialisation</option>
          {ALL_SPECIALISATIONS.map((spec) => (
            <option key={spec} value={spec}>{spec}</option>
          ))}
        </select>
      </fieldset>
      <fieldset className="border-b border-line py-5">
        <label htmlFor="f-university-select" className="mb-2 block text-sm font-semibold text-navy">
          University
        </label>
        <select
          id="f-university-select"
          value={f.university}
          onChange={(e) => update({ university: e.target.value || null })}
          className="field-input text-sm"
        >
          <option value="">Any university</option>
          {universities.map((u) => (
            <option key={u.slug} value={u.slug}>{u.name}</option>
          ))}
        </select>
      </fieldset>
      <FilterGroup k="discipline" title="Discipline" options={disciplines.map((d) => ({ value: d.slug, label: d.name }))} />
      <FilterGroup k="duration" title="Duration" options={durationBuckets.map((d) => ({ value: d.id, label: d.label }))} />
      <FilterGroup k="location" title="State / City" options={ALL_LOCATIONS.map((l) => ({ value: l, label: l }))} />
      <p className="pt-4 text-xs leading-relaxed text-slate">A fee filter will appear once verified fee data is published.</p>
    </div>
  );

  return (
    <div className="wrap py-10 md:py-14">
      <div className="-mx-5 mb-6 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:px-0" role="tablist" aria-label="Course categories">
        {COURSE_CATEGORY_TABS.map((tab) => {
          const isCurrent = category === tab.id;
          return (
            <button
              key={tab.label}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              onClick={() => update({ category: tab.id || null })}
              className={`min-h-10 shrink-0 rounded-full border px-4 text-sm font-semibold transition-colors ${
                isCurrent
                  ? "border-navy bg-navy text-white"
                  : "border-line bg-white text-ink hover:border-navy hover:text-navy"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <div className="relative flex-1">
          <label htmlFor="course-search" className="sr-only">Search courses</label>
          <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate" aria-hidden="true" />
          <input
            id="course-search"
            type="search"
            value={qInput}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder="Search by course, subject or keyword, for example MBA or nursing"
            className="field-input !min-h-12 pl-11"
          />
        </div>
        <div className="flex gap-3">
          <button type="button" onClick={() => setDrawerOpen(true)} className="btn btn-secondary flex-1 lg:hidden">
            <SlidersHorizontal size={16} aria-hidden="true" /> Filters{activeCount ? ` (${activeCount})` : ""}
          </button>
          <div className="flex-1 md:flex-none">
            <label htmlFor="sort" className="sr-only">Sort by</label>
            <select
              id="sort"
              value={sort}
              onChange={(e) => update({ sort: e.target.value === "relevance" ? null : e.target.value })}
              className="field-input !min-h-12 md:w-52"
            >
              <option value="relevance">Sort: Relevance</option>
              <option value="duration-asc">Sort: Shortest first</option>
              <option value="duration-desc">Sort: Longest first</option>
              <option value="name">Sort: Name (A to Z)</option>
            </select>
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[260px_1fr]">
        <aside className="hidden lg:block" aria-label="Filters">
          <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pr-3">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-base font-semibold">Filters</h2>
              {activeCount > 0 && (
                <button type="button" onClick={clearFilters} className="text-sm font-medium text-emerald-deep hover:text-navy">
                  Clear filters
                </button>
              )}
            </div>
            {filterPanel}
          </div>
        </aside>

        <section aria-label="Course results">
          <div className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-2">
            <p className="text-[15px] text-slate" aria-live="polite">
              <span className="font-semibold text-ink">{results.length}</span> course{results.length === 1 ? "" : "s"} found
            </p>
            {FILTER_KEYS.filter((k) => f[k]).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => update({ [k]: null })}
                className="inline-flex min-h-8 items-center gap-1.5 rounded-full bg-mist px-3 text-sm text-ink hover:bg-line"
              >
                {k === "discipline"
                  ? disciplines.find((d) => d.slug === f[k])?.name
                  : k === "duration"
                    ? durationBuckets.find((d) => d.id === f[k])?.label
                    : k === "university"
                      ? universities.find((u) => u.slug === f[k])?.name
                      : f[k]}
                <X size={14} aria-label="Remove filter" />
              </button>
            ))}
          </div>

          {shown.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate/40 px-6 py-14 text-center">
              <h3 className="text-lg font-semibold">No courses match these filters</h3>
              <p className="mx-auto mt-2 max-w-[44ch] text-[15px] text-slate">
                Try removing a filter or searching a broader term. Or tell us what you&apos;re looking for and we&apos;ll suggest options.
              </p>
              <div className="mt-5 flex justify-center gap-3">
                <button type="button" className="btn btn-secondary" onClick={clearFilters}>
                  Clear filters
                </button>
                <EnquiryButton>Talk to a counsellor</EnquiryButton>
              </div>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {shown.map((c) => (
                <CourseCard key={c.slug} c={c} />
              ))}
            </div>
          )}

          <Pagination page={cur} pages={pages} hrefFor={(p) => buildHref({ page: p === 1 ? null : String(p) })} />

          <aside className="mt-12 flex flex-col gap-4 rounded-xl bg-emerald-tint p-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-lg font-semibold">Not sure which course is right for you?</h2>
              <p className="mt-1 text-[15px] text-ink/75">A counsellor can narrow it down based on your marks, interests and budget.</p>
            </div>
            <EnquiryButton className="btn btn-primary shrink-0" note="Not sure which course is right for me">
              Talk to a counsellor
            </EnquiryButton>
          </aside>

          <section aria-labelledby="guides-heading" className="mt-12 border-t border-line pt-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 id="guides-heading" className="text-lg font-semibold text-navy">Decision guides before you apply</h2>
              <Link href="/resources" className="text-sm font-semibold text-emerald-deep hover:text-navy">
                All guides →
              </Link>
            </div>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {articles.slice(0, 3).map((guide) => (
                <Link
                  key={guide.slug}
                  href={`/resources/${guide.slug}`}
                  className="group rounded-xl border border-line bg-white p-4 transition-colors hover:border-navy"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-deep">
                    <BookOpen size={13} aria-hidden="true" />
                    {guide.category} · {guide.minutes} min
                  </span>
                  <h3 className="mt-2 text-[15px] font-semibold leading-snug text-navy group-hover:underline">
                    {guide.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate">{guide.summary}</p>
                </Link>
              ))}
            </div>
          </section>
        </section>
      </div>

      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Filters">
          <button type="button" className="absolute inset-0 bg-navy-deep/55" aria-label="Close filters" onClick={() => setDrawerOpen(false)} />
          <div className="absolute inset-x-0 bottom-0 flex max-h-[88vh] flex-col rounded-t-2xl bg-white">
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <h2 className="text-lg font-semibold">Filters</h2>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close"
                className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-mist"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-5">{filterPanel}</div>
            <div className="flex gap-3 border-t border-line px-5 py-4">
              <button type="button" className="btn btn-secondary flex-1" onClick={clearFilters}>
                Clear
              </button>
              <button type="button" className="btn btn-primary flex-1" onClick={() => setDrawerOpen(false)}>
                Show {results.length} results
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
