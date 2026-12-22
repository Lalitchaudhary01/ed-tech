import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { universities } from "@/lib/data/universities";
import { DemoNotice, SectionHead, UniversityCard } from "@/components/ui";

const FEATURED_SAMPLE = [
  universities.find((u) => u.slug === "university-of-delhi") ?? universities[0],
  universities.find((u) => u.slug === "amity-university-online") ?? universities[0],
  universities.find((u) => u.slug === "university-of-manchester") ?? universities[0],
].filter(Boolean);

const CATEGORY_LINKS = [
  { label: "All Universities", href: "/universities" },
  { label: "Universities in India", href: "/universities?category=india" },
  { label: "International Universities", href: "/universities?category=international" },
  { label: "Online Universities", href: "/universities?category=online" },
  { label: "Undergraduate", href: "/universities?category=undergraduate" },
  { label: "Postgraduate", href: "/universities?category=postgraduate" },
] as const;

export default function FeaturedUniversitiesSection() {
  return (
    <section className="py-16 md:py-22" aria-labelledby="featured-unis-h">
      <div className="wrap">
        <SectionHead
          eyebrow="University Showcase"
          title="Compare universities with transparent partner disclosure"
          intro="Explore campus and online universities in India and abroad with degree levels, study modes, verified tuition status and direct WhatsApp guidance."
          action={{ label: "Explore all universities", href: "/universities" }}
        />

        <div className="-mx-5 mb-7 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:px-0">
          {CATEGORY_LINKS.map((item) => (
            <Link key={item.label} href={item.href} className="chip shrink-0 !text-[13.5px]">
              {item.label}
            </Link>
          ))}
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {FEATURED_SAMPLE.map((u) => (
            <UniversityCard key={u.slug} u={u} />
          ))}
        </div>

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex-1">
            <DemoNotice />
          </div>
          <Link href="/compare?tab=universities" className="btn btn-secondary shrink-0">
            Compare Universities
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
