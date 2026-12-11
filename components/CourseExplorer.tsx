"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { courses, courseLocations } from "@/lib/data/courses";
import { disciplines, durationBuckets, levels, modes } from "@/lib/data/categories";
import { CourseCard, Pagination } from "./ui";
import EnquiryButton from "./EnquiryButton";

const PAGE_SIZE = 9;
const keys = ["level", "discipline", "mode", "duration", "location"] as const;
type Key = (typeof keys)[number];
const allLocations = Array.from(new Set(courses.flatMap(courseLocations))).sort();

export default function CourseExplorer() {
  const sp = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [drawer, setDrawer] = useState(false);
  const [loading, setLoading] = useState(true);

  const q = sp.get("q") ?? "";
  const sort = sp.get("sort") ?? "relevance";
  const page = Math.max(1, Number(sp.get("page") ?? 1) || 1);
  const f = Object.fromEntries(keys.map((k) => [k, sp.get(k) ?? ""])) as Record<Key, string>;
  const [qInput, setQInput] = useState(q);

  useEffect(() => { setLoading(false); }, []);
  useEffect(() => setQInput(q), [q]);
  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [drawer]);

  const href = (patch: Record<string, string | null>) => {
    const p = new URLSearchParams(sp.toString());
    Object.entries(patch).forEach(([k, v]) => (v ? p.set(k, v) : p.delete(k)));
    if (!("page" in patch)) p.delete("page");
    const s = p.toString();
    return s ? `${pathname}?${s}` : pathname;
  };
  const update = (patch: Record<string, string | null>) => router.replace(href(patch), { scroll: false });

  // Debounce search so we don't push history on each keystroke
  useEffect(() => {
    if (qInput === q) return;
    const t = setTimeout(() => update({ q: qInput.trim() || null }), 250);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [qInput]);

  const results = useMemo(() => {
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    const dur = durationBuckets.find((d) => d.id === f.duration);
    const score = (c: (typeof courses)[number]) => {
      if (!terms.length) return c.featured ? 1 : 0;
      const title = c.title.toLowerCase();
      const hay = `${title} ${c.overview} ${c.level} ${c.discipline.replace(/-/g, " ")} ${c.modes.join(" ")}`.toLowerCase();
      if (!terms.every((t) => hay.includes(t))) return -1;
      return terms.reduce((s, t) => s + (title.includes(t) ? 3 : 1), 0);
    };
    let list = courses.map((c) => ({ c, s: score(c) })).filter(({ c, s }) => {
      if (s < 0) return false;
      if (f.level && c.level !== f.level) return false;
      if (f.discipline === "online-distance" ? !(c.modes.includes("Online") || c.modes.includes("Distance")) : f.discipline && c.discipline !== f.discipline) return false;
      if (f.mode && !c.modes.includes(f.mode as never)) return false;
      if (dur && !dur.test(c.months)) return false;
      if (f.location && !courseLocations(c).includes(f.location)) return false;
      return true;
    });
    if (sort === "duration-asc") list = list.sort((a, b) => a.c.months - b.c.months);
    else if (sort === "duration-desc") list = list.sort((a, b) => b.c.months - a.c.months);
    else if (sort === "name") list = list.sort((a, b) => a.c.title.localeCompare(b.c.title));
    else list = list.sort((a, b) => b.s - a.s);
    return list.map((x) => x.c);
  }, [q, sort, f.level, f.discipline, f.mode, f.duration, f.location]);

  const pages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const cur = Math.min(page, pages);
  const shown = results.slice((cur - 1) * PAGE_SIZE, cur * PAGE_SIZE);
  const activeCount = keys.filter((k) => f[k]).length + (q ? 1 : 0);

  const Group = ({ k, title, options }: { k: Key; title: string; options: { value: string; label: string }[] }) => (
    <fieldset className="border-b border-line py-5 first:pt-0">
      <legend className="mb-3 text-sm font-semibold text-navy">{title}</legend>
      <div className="space-y-1">
        {[{ value: "", label: "Any" }, ...options].map((o) => (
          <label key={o.value} className="flex min-h-9 cursor-pointer items-center gap-2.5 text-[15px] text-ink">
            <input type="radio" name={`f-${k}`} checked={f[k] === o.value} onChange={() => update({ [k]: o.value || null })} className="h-4 w-4 accent-[#238B68]" />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  );

  const panel = (
    <div>
      <Group k="level" title="Education level" options={levels.map((l) => ({ value: l, label: l }))} />
      <Group k="discipline" title="Discipline" options={disciplines.map((d) => ({ value: d.slug, label: d.name }))} />
      <Group k="mode" title="Study mode" options={modes.map((m) => ({ value: m, label: m }))} />
      <Group k="duration" title="Duration" options={durationBuckets.map((d) => ({ value: d.id, label: d.label }))} />
      <Group k="location" title="Location" options={allLocations.map((l) => ({ value: l, label: l }))} />
      <p className="pt-4 text-xs leading-relaxed text-slate">A fee filter will appear once enough verified fee data is available.</p>
    </div>
  );

  return (
    <div className="wrap py-10 md:py-14">
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <div className="relative flex-1">
          <label htmlFor="course-search" className="sr-only">Search courses</label>
          <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate" aria-hidden />
          <input
            id="course-search" type="search" value={qInput} onChange={(e) => setQInput(e.target.value)}
            placeholder="Search by course, subject or keyword, for example MBA or nursing"
            className="field-input !min-h-12 pl-11"
          />
        </div>
        <div className="flex gap-3">
          <button type="button" onClick={() => setDrawer(true)} className="btn btn-secondary flex-1 lg:hidden">
            <SlidersHorizontal size={16} aria-hidden /> Filters{activeCount ? ` (${activeCount})` : ""}
          </button>
          <div className="flex-1 md:flex-none">
            <label htmlFor="sort" className="sr-only">Sort by</label>
            <select id="sort" value={sort} onChange={(e) => update({ sort: e.target.value === "relevance" ? null : e.target.value })} className="field-input !min-h-12 md:w-52">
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
              {activeCount > 0 && <button type="button" onClick={() => { setQInput(""); router.replace(pathname, { scroll: false }); }} className="text-sm font-medium text-emerald-deep hover:text-navy">Clear filters</button>}
            </div>
            {panel}
          </div>
        </aside>

        <section aria-label="Course results">
          <div className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-2">
            <p className="text-[15px] text-slate" aria-live="polite"><span className="font-semibold text-ink">{results.length}</span> course{results.length === 1 ? "" : "s"} found</p>
            {keys.filter((k) => f[k]).map((k) => (
              <button key={k} type="button" onClick={() => update({ [k]: null })} className="inline-flex min-h-8 items-center gap-1.5 rounded-full bg-mist px-3 text-sm text-ink hover:bg-line">
                {k === "discipline" ? disciplines.find((d) => d.slug === f[k])?.name : k === "duration" ? durationBuckets.find((d) => d.id === f[k])?.label : f[k]}
                <X size={14} aria-label="Remove filter" />
              </button>
            ))}
          </div>

          {loading ? (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3" role="status" aria-label="Loading courses">
              {Array.from({ length: 6 }).map((_, i) => <div key={i} className="h-44 animate-pulse rounded-xl bg-mist" />)}
            </div>
          ) : shown.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate/40 px-6 py-14 text-center">
              <h3 className="text-lg font-semibold">No courses match these filters</h3>
              <p className="mx-auto mt-2 max-w-[44ch] text-[15px] text-slate">Try removing a filter or searching a broader term. Or tell us what you're looking for and we'll suggest options.</p>
              <div className="mt-5 flex justify-center gap-3">
                <button type="button" className="btn btn-secondary" onClick={() => { setQInput(""); router.replace(pathname, { scroll: false }); }}>Clear filters</button>
                <EnquiryButton>Talk to a counsellor</EnquiryButton>
              </div>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {shown.map((c) => <CourseCard key={c.slug} c={c} />)}
            </div>
          )}

          <Pagination page={cur} pages={pages} hrefFor={(p) => href({ page: p === 1 ? null : String(p) })} />

          <aside className="mt-12 flex flex-col gap-4 rounded-xl bg-emerald-tint p-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-lg font-semibold">Not sure which course is right for you?</h2>
              <p className="mt-1 text-[15px] text-ink/75">A counsellor can narrow it down based on your marks, interests and budget.</p>
            </div>
            <EnquiryButton className="btn btn-primary shrink-0" note="Not sure which course is right for me">Talk to a counsellor</EnquiryButton>
          </aside>
        </section>
      </div>

      {drawer && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Filters">
          <button className="absolute inset-0 bg-navy-deep/55" aria-label="Close filters" onClick={() => setDrawer(false)} />
          <div className="absolute inset-x-0 bottom-0 flex max-h-[88vh] flex-col rounded-t-2xl bg-white">
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <h2 className="text-lg font-semibold">Filters</h2>
              <button onClick={() => setDrawer(false)} aria-label="Close" className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-mist"><X size={20} /></button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-5">{panel}</div>
            <div className="flex gap-3 border-t border-line px-5 py-4">
              <button className="btn btn-secondary flex-1" onClick={() => { setQInput(""); router.replace(pathname, { scroll: false }); }}>Clear</button>
              <button className="btn btn-primary flex-1" onClick={() => setDrawer(false)}>Show {results.length} results</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export { Link };
