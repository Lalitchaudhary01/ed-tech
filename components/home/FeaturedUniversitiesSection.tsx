import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { universities } from "@/lib/data/universities";
import { DemoNotice, SectionHead, UniversityCard } from "@/components/ui";

const FEATURED_SAMPLE = [
  universities.find((u) => u.slug === "university-of-delhi") ?? universities[0],
  universities.find((u) => u.slug === "iit-delhi") ?? universities[0],
  universities.find((u) => u.slug === "amity-university-online") ?? universities[0],
].filter(Boolean);

const CATEGORY_LINKS = [
  { label: "All Indian Universities", href: "/universities" },
  { label: "Central Universities", href: "/universities?category=Central+Universities" },
  { label: "State Universities", href: "/universities?category=State+Universities" },
  { label: "Private Universities", href: "/universities?category=Private+Universities" },
  { label: "Deemed Universities", href: "/universities?category=Deemed+Universities" },
  { label: "Online Universities", href: "/online-universities-in-india" },
] as const;

export default function FeaturedUniversitiesSection() {
  return (
    <section className="py-16 md:py-22" aria-labelledby="featured-unis-h">
      <div className="wrap">
        <SectionHead
          eyebrow="Featured Indian Universities"
          title="Compare Indian universities with transparent verification"
          intro="Explore verified Central, State, Deemed and UGC-DEB Online universities across India with official domains, study modes and direct WhatsApp guidance."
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
