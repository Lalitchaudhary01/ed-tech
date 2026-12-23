"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Building2, GraduationCap, Search } from "lucide-react";

export default function IndiaSearchSection({
  universitiesCount,
  collegesCount,
  statesCount,
}: {
  universitiesCount: number;
  collegesCount: number;
  statesCount: number;
}) {
  const router = useRouter();
  const [target, setTarget] = useState<"colleges" | "universities" | "courses">("colleges");
  const [query, setQuery] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    const base = target === "colleges" ? "/colleges" : target === "universities" ? "/universities" : "/courses";
    router.push(trimmed ? `${base}?q=${encodeURIComponent(trimmed)}` : base);
  };

  return (
    <section className="border-b border-line bg-white py-10 md:py-14" aria-labelledby="india-search-h">
      <div className="wrap">
        <div className="rounded-3xl border border-line bg-mist/60 p-6 md:p-9">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-emerald">Search Across India</p>
              <h2 id="india-search-h" className="mt-1.5 text-2xl font-bold text-navy md:text-3xl">
                Search universities, colleges and courses
              </h2>
            </div>
            <p className="text-sm text-slate">
              Indexing <strong className="text-navy">{universitiesCount.toLocaleString("en-IN")}</strong> universities &amp;{" "}
              <strong className="text-navy">{collegesCount.toLocaleString("en-IN")}</strong> colleges across{" "}
              <strong className="text-navy">{statesCount}</strong> Indian states &amp; UTs.
            </p>
          </div>

          <div className="mt-5 flex flex-wrap gap-2" role="tablist" aria-label="Search directory target">
            <button
              type="button"
              role="tab"
              aria-selected={target === "colleges"}
              onClick={() => setTarget("colleges")}
              className={`inline-flex min-h-10 items-center gap-1.5 rounded-full border px-4 text-sm font-semibold transition-colors ${
                target === "colleges" ? "border-navy bg-navy text-white" : "border-line bg-white text-navy hover:border-navy"
              }`}
            >
              <Building2 size={15} aria-hidden="true" /> Indian Colleges
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={target === "universities"}
              onClick={() => setTarget("universities")}
              className={`inline-flex min-h-10 items-center gap-1.5 rounded-full border px-4 text-sm font-semibold transition-colors ${
                target === "universities" ? "border-navy bg-navy text-white" : "border-line bg-white text-navy hover:border-navy"
              }`}
            >
              <GraduationCap size={15} aria-hidden="true" /> Indian Universities
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={target === "courses"}
              onClick={() => setTarget("courses")}
              className={`inline-flex min-h-10 items-center gap-1.5 rounded-full border px-4 text-sm font-semibold transition-colors ${
                target === "courses" ? "border-navy bg-navy text-white" : "border-line bg-white text-navy hover:border-navy"
              }`}
            >
              Courses &amp; Degrees
            </button>
          </div>

          <form
            onSubmit={handleSubmit}
            role="search"
            className="mt-4 flex flex-col gap-3 rounded-2xl border border-line bg-white p-2 shadow-2xs sm:flex-row sm:items-center"
          >
            <div className="relative flex flex-1 items-center">
              <label htmlFor="home-india-search" className="sr-only">Search Indian institutions or courses</label>
              <Search size={18} className="pointer-events-none absolute left-3.5 text-slate" aria-hidden="true" />
              <input
                id="home-india-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  target === "colleges"
                    ? "Search colleges by name, city, district, state or engineering/management branch..."
                    : target === "universities"
                      ? "Search central, state, private, deemed or online universities in India..."
                      : "Search MBA, BBA, BCA, B.Tech, MCA, Nursing, Law..."
                }
                className="min-h-12 w-full rounded-xl bg-transparent pl-10 pr-3 text-[15px] text-ink placeholder:text-slate/75 focus:outline-none"
              />
            </div>
            <button type="submit" className="btn btn-navy !min-h-12 !px-6 shrink-0">
              Search {target === "colleges" ? "Colleges" : target === "universities" ? "Universities" : "Courses"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
