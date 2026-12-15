import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";
import { universities } from "@/lib/data/universities";
import { UniversityCard } from "@/components/ui";

const SAMPLE_UNIVERSITIES = universities.slice(0, 3);

export default function UniversityDiscoverySection() {
  return (
    <section className="py-16 md:py-20" aria-labelledby="uni-discovery-h">
      <div className="wrap">
        <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 id="uni-discovery-h" className="text-[28px] font-semibold leading-[1.15] md:text-[38px]">
              Explore institutions across formats and states
            </h2>
            <p className="mt-2 max-w-[60ch] text-[16.5px] text-slate">
              Sample profiles from our directory. Official Partner badges appear only where written agreements exist, and approvals are displayed only when date-verified.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/career-guidance" className="btn btn-secondary">
              <Compass size={16} aria-hidden="true" />
              Career Finder
            </Link>
            <Link href="/universities" className="btn btn-primary">
              All {universities.length} institutions
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {SAMPLE_UNIVERSITIES.map((u) => (
            <UniversityCard key={u.slug} u={u} />
          ))}
        </div>
      </div>
    </section>
  );
}
