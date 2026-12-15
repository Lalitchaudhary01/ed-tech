"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Scale } from "lucide-react";
import { courses } from "@/lib/data/courses";
import { CourseCard } from "@/components/ui";

type TabId = "featured" | "undergraduate" | "postgraduate" | "online";

const TABS: ReadonlyArray<{ id: TabId; label: string }> = [
  { id: "featured", label: "Featured" },
  { id: "undergraduate", label: "Undergraduate" },
  { id: "postgraduate", label: "Postgraduate" },
  { id: "online", label: "Online & Flexible" },
];

export default function FeaturedCoursesSection() {
  const [tab, setTab] = useState<TabId>("featured");

  const filtered = (() => {
    if (tab === "undergraduate") return courses.filter((c) => c.level === "Undergraduate").slice(0, 6);
    if (tab === "postgraduate") {
      return courses
        .filter((c) => c.level === "Postgraduate" || c.level === "Executive programme")
        .slice(0, 6);
    }
    if (tab === "online") {
      return courses
        .filter((c) => c.modes.includes("Online") || c.modes.includes("Hybrid"))
        .slice(0, 6);
    }
    return courses.filter((c) => c.featured).slice(0, 6);
  })();

  return (
    <section className="border-y border-line bg-mist/60 py-16 md:py-20" aria-labelledby="featured-courses-h">
      <div className="wrap">
        <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 id="featured-courses-h" className="text-[28px] font-semibold leading-[1.15] md:text-[38px]">
              Programmes you can explore and compare
            </h2>
            <p className="mt-2 max-w-[58ch] text-[16.5px] text-slate">
              Sample programmes from our directory. Tap Compare on any card to evaluate options side by side.
            </p>
          </div>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Course category tabs">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={tab === t.id}
                onClick={() => setTab(t.id)}
                className={`min-h-10 rounded-full border px-4 text-sm font-medium transition-colors ${
                  tab === t.id
                    ? "border-navy bg-navy text-white"
                    : "border-line bg-white text-ink hover:border-navy"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((c) => (
            <CourseCard key={c.slug} c={c} />
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-slate">
            Demo records: fees, rankings, and recognitions appear only after verification.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/compare" className="btn btn-secondary">
              <Scale size={16} aria-hidden="true" /> Compare options
            </Link>
            <Link href="/courses" className="btn btn-primary">
              Explore all {courses.length} courses <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
