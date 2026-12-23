"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Search } from "lucide-react";

export interface InstitutionDirectoryFiltersProps {
  kind: "university" | "college";
  searchPlaceholder: string;
  facets: {
    states: string[];
    districts: string[];
    categories: string[];
    institutionTypes: string[];
    courseCategories: string[];
  };
  current: {
    q: string;
    state: string;
    district: string;
    category: string;
    institutionType: string;
    courseCategory: string;
    tier: string;
    sort: string;
  };
  total: number;
}

export default function InstitutionDirectoryFilters({
  kind,
  searchPlaceholder,
  facets,
  current,
  total,
}: InstitutionDirectoryFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();
  const [qInput, setQInput] = useState(current.q);
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    setQInput(current.q);
  }, [current.q]);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const update = (patch: Record<string, string | null>) => {
    const p = new URLSearchParams(sp.toString());
    Object.entries(patch).forEach(([k, v]) => (v ? p.set(k, v) : p.delete(k)));
    if (!("page" in patch)) p.delete("page");
    if ("state" in patch && patch.state !== current.state) p.delete("district");
    const qs = p.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const handleSearch = (val: string) => {
    setQInput(val);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      update({ q: val.trim() || null });
    }, 280);
  };

  const hasActive = Boolean(
    current.q ||
      current.state ||
      current.district ||
      current.category ||
      current.institutionType ||
      current.courseCategory ||
      (current.tier && current.tier !== "all") ||
      (current.sort && current.sort !== "priority"),
  );

  return (
    <div>
      <div className="-mx-5 mb-6 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:px-0" role="tablist" aria-label="Institution categories">
        <button
          type="button"
          role="tab"
          aria-selected={!current.category}
          onClick={() => update({ category: null })}
          className={`min-h-10 shrink-0 rounded-full border px-4 text-sm font-semibold transition-colors ${
            !current.category ? "border-navy bg-navy text-white" : "border-line bg-white text-ink hover:border-navy hover:text-navy"
          }`}
        >
          All {kind === "university" ? "Universities" : "Colleges"}
        </button>
        {facets.categories.map((cat) => {
          const active = current.category === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => update({ category: active ? null : cat })}
              className={`min-h-10 shrink-0 rounded-full border px-4 text-sm font-semibold transition-colors ${
                active ? "border-navy bg-navy text-white" : "border-line bg-white text-ink hover:border-navy hover:text-navy"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="relative">
        <label htmlFor={`${kind}-search`} className="sr-only">
          Search {kind === "university" ? "universities" : "colleges"}
        </label>
        <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate" aria-hidden="true" />
        <input
          id={`${kind}-search`}
          type="search"
          value={qInput}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder={searchPlaceholder}
          className="field-input !min-h-12 pl-11"
        />
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label htmlFor={`${kind}-state`} className="field-label">State / UT</label>
          <select
            id={`${kind}-state`}
            value={current.state}
            onChange={(e) => update({ state: e.target.value || null })}
            className="field-input"
          >
            <option value="">All Indian States &amp; UTs</option>
            {facets.states.map((st) => (
              <option key={st} value={st}>{st}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={`${kind}-district`} className="field-label">District / City</label>
          <select
            id={`${kind}-district`}
            value={current.district}
            onChange={(e) => update({ district: e.target.value || null })}
            className="field-input"
          >
            <option value="">{current.state ? `All Districts in ${current.state}` : "All Districts"}</option>
            {facets.districts.map((dt) => (
              <option key={dt} value={dt}>{dt}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={`${kind}-course-cat`} className="field-label">Course Category</label>
          <select
            id={`${kind}-course-cat`}
            value={current.courseCategory}
            onChange={(e) => update({ courseCategory: e.target.value || null })}
            className="field-input"
          >
            <option value="">Any Course Field</option>
            {facets.courseCategories.map((cc) => (
              <option key={cc} value={cc}>{cc}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={`${kind}-tier`} className="field-label">Data Verification</label>
          <select
            id={`${kind}-tier`}
            value={current.tier}
            onChange={(e) => update({ tier: e.target.value === "all" ? null : e.target.value })}
            className="field-input"
          >
            <option value="all">All Verified &amp; Directory Sources</option>
            <option value="official-verified">Official Website Verified Only</option>
            <option value="third-party-aicte-mirror">AICTE Directory Source</option>
          </select>
        </div>
      </div>

      <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
        <div className="flex flex-wrap items-center gap-4">
          <p className="text-[15px] text-slate" aria-live="polite">
            <span className="font-semibold text-navy">{total.toLocaleString("en-IN")}</span>{" "}
            {kind === "university" ? "universities" : "colleges"} matched
          </p>
          {hasActive && (
            <button
              type="button"
              onClick={() => {
                setQInput("");
                router.replace(pathname, { scroll: false });
              }}
              className="text-sm font-medium text-emerald-deep hover:text-navy"
            >
              Clear filters
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor={`${kind}-sort`} className="text-sm text-slate">Sort by</label>
          <select
            id={`${kind}-sort`}
            value={current.sort}
            onChange={(e) => update({ sort: e.target.value === "priority" ? null : e.target.value })}
            className="field-input !w-auto !min-h-10 !py-1.5 text-sm"
          >
            <option value="priority">Verified First</option>
            <option value="name">Name (A to Z)</option>
            <option value="programmes">Most Courses Listed</option>
          </select>
        </div>
      </div>
    </div>
  );
}
