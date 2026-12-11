"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import { universities, states, institutionTypes } from "@/lib/data/universities";
import { courses } from "@/lib/data/courses";
import { UniversityCard } from "./ui";
import EnquiryButton from "./EnquiryButton";

const programmeOptions = Array.from(new Set(courses.map((c) => c.title))).sort();

export default function UniversityExplorer() {
  const sp = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const q = sp.get("q") ?? "";
  const [qInput, setQInput] = useState(q);
  const f = { state: sp.get("state") ?? "", programme: sp.get("programme") ?? "", mode: sp.get("mode") ?? "", type: sp.get("type") ?? "" };
  const [loading, setLoading] = useState(true);
  useEffect(() => setLoading(false), []);

  const update = (patch: Record<string, string | null>) => {
    const p = new URLSearchParams(sp.toString());
    Object.entries(patch).forEach(([k, v]) => (v ? p.set(k, v) : p.delete(k)));
    const s = p.toString();
    router.replace(s ? `${pathname}?${s}` : pathname, { scroll: false });
  };

  useEffect(() => {
    if (qInput === q) return;
    const t = setTimeout(() => update({ q: qInput.trim() || null }), 250);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [qInput]);

  const results = useMemo(() => {
    const t = q.toLowerCase();
    return universities.filter((u) => {
      if (t && !`${u.name} ${u.city} ${u.state} ${u.overview}`.toLowerCase().includes(t)) return false;
      if (f.state && u.state !== f.state) return false;
      if (f.type && u.type !== f.type) return false;
      if (f.mode && !u.modes.includes(f.mode as never)) return false;
      if (f.programme && !courses.find((c) => c.title === f.programme)?.universities.includes(u.slug)) return false;
      return true;
    });
  }, [q, f.state, f.type, f.mode, f.programme]);

  const active = Object.values(f).some(Boolean) || q;
  const clear = () => { setQInput(""); router.replace(pathname, { scroll: false }); };

  const Select = ({ k, label, options }: { k: keyof typeof f; label: string; options: string[] }) => (
    <div>
      <label htmlFor={`u-${k}`} className="field-label">{label}</label>
      <select id={`u-${k}`} value={f[k]} onChange={(e) => update({ [k]: e.target.value || null })} className="field-input">
        <option value="">Any</option>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </div>
  );

  return (
    <div className="wrap py-10 md:py-14">
      <div className="relative">
        <label htmlFor="uni-search" className="sr-only">Search universities</label>
        <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate" aria-hidden />
        <input id="uni-search" type="search" value={qInput} onChange={(e) => setQInput(e.target.value)} placeholder="Search by institution, city or state" className="field-input !min-h-12 pl-11" />
      </div>
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Select k="state" label="State" options={states} />
        <Select k="programme" label="Programme" options={programmeOptions} />
        <Select k="mode" label="Study mode" options={["On-campus", "Online", "Distance", "Hybrid"]} />
        <Select k="type" label="Institution type" options={institutionTypes} />
      </div>
      <div className="mt-8 flex items-center justify-between">
        <p className="text-[15px] text-slate" aria-live="polite"><span className="font-semibold text-ink">{results.length}</span> institution{results.length === 1 ? "" : "s"} found</p>
        {active && <button className="text-sm font-medium text-emerald-deep hover:text-navy" onClick={clear}>Clear filters</button>}
      </div>

      {loading ? (
        <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3" role="status" aria-label="Loading">
          {[0, 1, 2].map((i) => <div key={i} className="h-52 animate-pulse rounded-xl bg-mist" />)}
        </div>
      ) : results.length === 0 ? (
        <div className="mt-5 rounded-xl border border-dashed border-slate/40 px-6 py-14 text-center">
          <h3 className="text-lg font-semibold">No institutions match these filters</h3>
          <p className="mx-auto mt-2 max-w-[44ch] text-[15px] text-slate">Try a broader search, or ask a counsellor to suggest options in your preferred location.</p>
          <div className="mt-5 flex justify-center gap-3">
            <button className="btn btn-secondary" onClick={clear}>Clear filters</button>
            <EnquiryButton>Talk to a counsellor</EnquiryButton>
          </div>
        </div>
      ) : (
        <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {results.map((u) => <UniversityCard key={u.slug} u={u} />)}
        </div>
      )}
    </div>
  );
}
