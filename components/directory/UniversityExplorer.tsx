"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { Search } from "lucide-react";
import { modes } from "@/lib/data/categories";
import { courses } from "@/lib/data/courses";
import { institutionTypes, states, universities } from "@/lib/data/universities";
import { trackEvent } from "@/lib/analytics";
import { UniversityCard } from "@/components/ui";
import EnquiryButton from "@/components/forms/EnquiryButton";

const PROGRAMME_OPTIONS = Array.from(new Set(courses.map((c) => c.title))).sort();
const COURSE_COUNT_BY_UNI = new Map(
  universities.map((u) => [u.slug, courses.filter((c) => c.universities.includes(u.slug)).length]),
);

export default function UniversityExplorer() {
  const sp = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const q = sp.get("q") ?? "";
  const sort = sp.get("sort") ?? "default";
  const [qInput, setQInput] = useState(q);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const f = {
    state: sp.get("state") ?? "",
    programme: sp.get("programme") ?? "",
    mode: sp.get("mode") ?? "",
    type: sp.get("type") ?? "",
    partner: sp.get("partner") ?? "",
    accreditation: sp.get("accreditation") ?? "",
  };

  useEffect(() => {
    setQInput(q);
  }, [q]);

  useEffect(() => () => clearTimeout(debounceRef.current), []);

  const update = (patch: Record<string, string | null>) => {
    const p = new URLSearchParams(sp.toString());
    Object.entries(patch).forEach(([k, v]) => (v ? p.set(k, v) : p.delete(k)));
    const s = p.toString();
    router.replace(s ? `${pathname}?${s}` : pathname, { scroll: false });
  };

  const handleSearchChange = (value: string) => {
    setQInput(value);
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      const trimmed = value.trim();
      if (trimmed) {
        trackEvent("university_search", { query: trimmed });
      }
      update({ q: trimmed || null });
    }, 250);
  };

  const clear = () => {
    clearTimeout(debounceRef.current);
    setQInput("");
    router.replace(pathname, { scroll: false });
  };

  const results = useMemo(() => {
    const t = q.toLowerCase();
    const filtered = universities.filter((u) => {
      if (t && !`${u.name} ${u.city} ${u.state} ${u.overview}`.toLowerCase().includes(t)) return false;
      if (f.state && u.state !== f.state) return false;
      if (f.type && u.type !== f.type) return false;
      if (f.mode && !u.modes.includes(f.mode as never)) return false;
      if (f.programme && !courses.find((c) => c.title === f.programme)?.universities.includes(u.slug)) return false;
      if (f.partner === "official" && !u.partner) return false;
      if (f.partner === "info" && u.partner) return false;
      const hasAcc = Boolean(u.accreditations && u.accreditations.length > 0);
      if (f.accreditation === "verified" && !hasAcc) return false;
      if (f.accreditation === "pending" && hasAcc) return false;
      return true;
    });

    if (sort === "name") {
      return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sort === "programmes") {
      return [...filtered].sort(
        (a, b) => (COURSE_COUNT_BY_UNI.get(b.slug) ?? 0) - (COURSE_COUNT_BY_UNI.get(a.slug) ?? 0) || a.name.localeCompare(b.name),
      );
    }
    return filtered;
  }, [q, sort, f.state, f.type, f.mode, f.programme, f.partner, f.accreditation]);

  const active = Object.values(f).some(Boolean) || Boolean(q) || sort !== "default";

  const Select = ({ k, label, options }: { k: keyof typeof f; label: string; options: readonly string[] }) => (
    <div>
      <label htmlFor={`u-${k}`} className="field-label">{label}</label>
      <select id={`u-${k}`} value={f[k]} onChange={(e) => update({ [k]: e.target.value || null })} className="field-input">
        <option value="">Any</option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </div>
  );

  return (
    <div className="wrap py-10 md:py-14">
      <div className="relative">
        <label htmlFor="uni-search" className="sr-only">Search universities</label>
        <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate" aria-hidden="true" />
        <input
          id="uni-search"
          type="search"
          value={qInput}
          onChange={(e) => handleSearchChange(e.target.value)}
          placeholder="Search by institution, city or state"
          className="field-input !min-h-12 pl-11"
        />
      </div>
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Select k="state" label="State" options={states} />
        <Select k="programme" label="Programme" options={PROGRAMME_OPTIONS} />
        <Select k="mode" label="Study mode" options={modes} />
        <Select k="type" label="Institution type" options={institutionTypes} />
        <div>
          <label htmlFor="u-partner" className="field-label">Partnership</label>
          <select id="u-partner" value={f.partner} onChange={(e) => update({ partner: e.target.value || null })} className="field-input">
            <option value="">Any</option>
            <option value="official">Official Partner</option>
            <option value="info">Information listing</option>
          </select>
        </div>
        <div>
          <label htmlFor="u-accreditation" className="field-label">Accreditations</label>
          <select id="u-accreditation" value={f.accreditation} onChange={(e) => update({ accreditation: e.target.value || null })} className="field-input">
            <option value="">Any</option>
            <option value="verified">Verified available</option>
            <option value="pending">Pending verification</option>
          </select>
        </div>
      </div>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <p className="text-[15px] text-slate" aria-live="polite">
            <span className="font-semibold text-ink">{results.length}</span> institution{results.length === 1 ? "" : "s"} found
          </p>
          {active && (
            <button type="button" className="text-sm font-medium text-emerald-deep hover:text-navy" onClick={clear}>
              Clear filters
            </button>
          )}
        </div>
        <div className="flex items-center gap-2">
          <label htmlFor="u-sort" className="text-sm text-slate">Sort by</label>
          <select
            id="u-sort"
            value={sort}
            onChange={(e) => update({ sort: e.target.value === "default" ? null : e.target.value })}
            className="field-input !w-auto !min-h-10 !py-1.5 text-sm"
          >
            <option value="default">Default</option>
            <option value="name">Name (A to Z)</option>
            <option value="programmes">Most programmes</option>
          </select>
        </div>
      </div>

      {results.length === 0 ? (
        <div className="mt-5 rounded-xl border border-dashed border-slate/40 px-6 py-14 text-center">
          <h3 className="text-lg font-semibold">No institutions match these filters</h3>
          <p className="mx-auto mt-2 max-w-[44ch] text-[15px] text-slate">
            Try a broader search, or ask a counsellor to suggest options in your preferred location.
          </p>
          <div className="mt-5 flex justify-center gap-3">
            <button type="button" className="btn btn-secondary" onClick={clear}>
              Clear filters
            </button>
            <EnquiryButton>Talk to a counsellor</EnquiryButton>
          </div>
        </div>
      ) : (
        <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {results.map((u) => (
            <UniversityCard key={u.slug} u={u} />
          ))}
        </div>
      )}
    </div>
  );
}
