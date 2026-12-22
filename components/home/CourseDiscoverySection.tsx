"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import { courses } from "@/lib/data/courses";
import { CourseCard, SectionHead } from "@/components/ui";

const CATEGORIES: ReadonlyArray<{ id: string; label: string; query: string }> = [
  { id: "mba", label: "MBA", query: "MBA" },
  { id: "bba", label: "BBA", query: "BBA" },
  { id: "bca", label: "BCA", query: "BCA" },
  { id: "btech", label: "B.Tech", query: "B.Tech" },
  { id: "mca", label: "MCA", query: "MCA" },
  { id: "mtech", label: "M.Tech", query: "M.Tech" },
  { id: "msc", label: "MSc", query: "M.Sc" },
  { id: "ms", label: "MS", query: "MS " },
  { id: "exec-mba", label: "Executive MBA", query: "Executive" },
  { id: "cert", label: "Professional Certifications", query: "Certificate" },
];

export default function CourseDiscoverySection() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCat, setSelectedCat] = useState<string>("All");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchTerm.trim();
    router.push(trimmed ? `/courses?q=${encodeURIComponent(trimmed)}` : "/courses");
  };

  const previewCourses =
    selectedCat === "All"
      ? courses.filter((c) => c.featured).slice(0, 3)
      : courses
          .filter(
            (c) =>
              selectedCat === "Certificate"
                ? c.discipline === "professional-programmes" || c.level === "Certificate"
                : selectedCat === "MS "
                  ? c.title.startsWith("MS ")
                  : c.title.toLowerCase().includes(selectedCat.toLowerCase()) ||
                    c.level.toLowerCase().includes(selectedCat.toLowerCase()),
          )
          .slice(0, 3);

  return (
    <section className="border-y border-line bg-mist py-16 md:py-22" aria-labelledby="course-discovery-h">
      <div className="wrap">
        <SectionHead
          eyebrow="Course Discovery"
          title="Find a Programme That Fits Your Goals"
          intro="Search across undergraduate, postgraduate, online and international programmes or jump straight into a degree category."
          action={{ label: "Browse all courses", href: "/courses" }}
        />

        <form
          onSubmit={handleSubmit}
          role="search"
          aria-label="Search programmes"
          className="flex flex-col gap-3 rounded-2xl border border-line bg-white p-2 shadow-xs sm:flex-row sm:items-center"
        >
          <div className="relative flex flex-1 items-center">
            <label htmlFor="home-programme-search" className="sr-only">
              Search courses, degrees or streams
            </label>
            <Search size={18} className="pointer-events-none absolute left-3.5 text-slate" aria-hidden="true" />
            <input
              id="home-programme-search"
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search degrees, subjects or study modes (e.g. MBA, B.Tech, MS, Online MCA)..."
              className="min-h-12 w-full rounded-xl bg-transparent pl-10 pr-3 text-[15px] text-ink placeholder:text-slate/75 focus:outline-none"
            />
          </div>
          <button type="submit" className="btn btn-navy !min-h-12 !px-6 shrink-0">
            Search Programmes
          </button>
        </form>

        <div className="-mx-5 mt-6 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:px-0" role="tablist" aria-label="Course categories">
          <button
            type="button"
            role="tab"
            aria-selected={selectedCat === "All"}
            onClick={() => setSelectedCat("All")}
            className={`min-h-10 shrink-0 rounded-full border px-4 text-sm font-semibold transition-colors ${
              selectedCat === "All"
                ? "border-navy bg-navy text-white"
                : "border-line bg-white text-navy hover:border-navy"
            }`}
          >
            All Popular
          </button>
          {CATEGORIES.map((cat) => {
            const active = selectedCat === cat.query;
            return (
              <button
                key={cat.label}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCat(cat.query)}
                className={`min-h-10 shrink-0 rounded-full border px-4 text-sm font-semibold transition-colors ${
                  active
                    ? "border-navy bg-navy text-white"
                    : "border-line bg-white text-ink hover:border-navy hover:text-navy"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {previewCourses.map((c) => (
            <CourseCard key={c.slug} c={c} />
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-line/80 pt-5 text-sm">
          <p className="text-slate">
            Want to evaluate duration, eligibility and study modes side by side?
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/compare?tab=courses" className="inline-flex items-center gap-1.5 font-semibold text-navy hover:text-emerald">
              Compare Courses <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link href="/career-guidance" className="inline-flex items-center gap-1.5 font-semibold text-emerald hover:text-navy">
              Use Career Finder <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
