import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Briefcase, Check } from "lucide-react";

const TRACKS = [
  "Online MBA",
  "Online MCA",
  "Executive Programmes",
  "Professional Certifications",
  "Career Development & Transitions",
] as const;

export default function ProfessionalsSection() {
  return (
    <section className="bg-navy py-16 text-white md:py-22" aria-labelledby="pro-section-h">
      <div className="wrap grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-gold">
            <Briefcase size={14} aria-hidden="true" />
            For Working Professionals
          </p>
          <h2 id="pro-section-h" className="mt-3 max-w-[20ch] text-[30px] font-bold leading-[1.12] !text-white md:text-[38px]">
            Advance your qualification without pausing your career
          </h2>
          <p className="mt-4 max-w-[54ch] text-[16.5px] leading-relaxed text-white/80">
            Compare flexible weekend, blended and UGC-aligned online degrees built around active work schedules and long-term role progression.
          </p>

          <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
            {TRACKS.map((track) => (
              <li key={track} className="flex items-center gap-2.5 text-[14.5px] font-medium text-white/90">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold/20 text-gold">
                  <Check size={13} aria-hidden="true" />
                </span>
                {track}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/working-professionals" className="btn btn-gold !min-h-12 !px-6">
              Explore Professional Programmes
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link href="/courses?mode=Online" className="btn btn-outlineDark !min-h-12 !px-6">
              Browse Online Degrees
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-3xl border border-white/15 bg-navy-sec p-2 shadow-2xl">
            <div className="relative aspect-[3/2] overflow-hidden rounded-2xl">
              <Image
                src="/images/professionals-study.jpg"
                alt="Working professionals discussing executive education and career options around a laptop"
                fill
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
