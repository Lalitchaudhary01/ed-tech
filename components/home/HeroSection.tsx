import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import EnquiryButton from "@/components/forms/EnquiryButton";
import { site } from "@/lib/site";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-line bg-gradient-to-b from-mist/70 via-white to-white">
      <div className="wrap grid items-center gap-12 py-12 md:py-18 lg:grid-cols-12 lg:gap-12 lg:py-22">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1.5 text-xs font-semibold text-navy shadow-2xs">
            <span className="h-2 w-2 rounded-full bg-gold" aria-hidden="true" />
            <span>India Higher Education Discovery · {site.tagline}</span>
          </div>

          <h1 className="mt-5 max-w-[19ch] text-[36px] font-bold leading-[1.06] tracking-[-0.03em] text-navy sm:text-[46px] lg:text-[52px]">
            Discover the Right University for Your Future
          </h1>

          <p className="mt-5 max-w-[56ch] text-[17px] leading-[1.65] text-slate md:text-[18.5px]">
            Explore Indian universities, colleges and courses. Compare your options and get admission guidance.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Link href="/universities" className="btn btn-primary !min-h-12 !px-6 text-[15px]">
              Explore Universities
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link href="/colleges" className="btn btn-secondary !min-h-12 !px-5 text-[15px]">
              Explore Colleges
            </Link>
            <Link href="/courses" className="btn btn-secondary !min-h-12 !px-5 text-[15px]">
              Find Courses
            </Link>
            <EnquiryButton className="btn btn-gold !min-h-12 !px-6 text-[15px]">
              Get Admission Guidance
            </EnquiryButton>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[13.5px] font-medium text-ink/80">
            <li className="inline-flex items-center gap-1.5">
              <CheckCircle2 size={15} className="text-emerald" aria-hidden="true" />
              All Indian States &amp; UTs
            </li>
            <li className="inline-flex items-center gap-1.5">
              <CheckCircle2 size={15} className="text-emerald" aria-hidden="true" />
              Official &amp; AICTE-sourced listings
            </li>
            <li className="inline-flex items-center gap-1.5">
              <CheckCircle2 size={15} className="text-emerald" aria-hidden="true" />
              Honest guidance — no false guarantees
            </li>
          </ul>
        </div>

        <div className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-3xl border border-line bg-white p-2 shadow-[0_28px_60px_-28px_rgba(16,28,53,0.3)]">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-mist">
              <Image
                src="/images/hero-campus.jpg"
                alt="Students walking across an Indian university campus in natural daylight"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 px-3 pb-2 pt-3 text-xs text-slate">
              <span className="font-semibold text-navy">Central · State · Private · Deemed · Online</span>
              <Link href="/compare" className="font-semibold text-emerald hover:underline">
                Compare options →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
