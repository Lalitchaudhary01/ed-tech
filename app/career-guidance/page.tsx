import type { Metadata } from "next";
import CareerFinder from "@/components/directory/CareerFinder";
import StepForm from "@/components/forms/StepForm";
import Faq from "@/components/ui/Faq";
import { SectionHead } from "@/components/ui";
import { faqByTopics } from "@/lib/data/content";
import { quickForm } from "@/lib/forms";
import { faqPageJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Career guidance: how counselling works",
  description: "What to expect from a career counselling session, how we shortlist options, and what counselling can and cannot promise.",
  alternates: { canonical: "/career-guidance" },
};

const process = [
  ["Listen", "We begin with your background, interests, constraints and goals. Parents and family are welcome on the call."],
  ["Map options", "We identify courses and pathways you are eligible for, and explain trade-offs in time, cost and format."],
  ["Compare institutions", "We compare a small number of institutions side by side and share our reasoning, including any partnership we have."],
  ["Decide and apply", "You choose. If you decide to apply, we help with documents, forms and follow-up."],
];

const expect = [
  "A conversation of about 30 to 45 minutes, by phone or video.",
  "A short written summary of options discussed.",
  "Honest views on eligibility, cost and whether a path is realistic.",
  "No pressure to enrol anywhere.",
];

const not = [
  "A guarantee of admission to any institution.",
  "A promise of placements, jobs or salary increases.",
  "A ranking of colleges. We do not publish rankings we cannot verify.",
];

export default function CareerGuidance() {
  const faqItems = faqByTopics(["Career counselling", "Counselling fees", "University selection", "Guarantees"]);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageJsonLd(faqItems)) }}
      />
      <section className="border-b border-line bg-mist">
        <div className="wrap py-14 md:py-20">
          <h1 className="max-w-[20ch] text-[36px] font-semibold leading-[1.08] tracking-[-0.03em] md:text-[52px]">Guidance that starts with you, not a brochure.</h1>
          <p className="mt-5 max-w-[58ch] text-[18px] leading-relaxed text-slate">
            Career counselling should leave you clearer, not more confused. Here is how ours works and what you can expect.
          </p>
        </div>
      </section>

      <section className="wrap pt-16 md:pt-20" aria-label="Interactive career direction finder">
        <CareerFinder />
      </section>

      <section className="wrap pt-20">
        <SectionHead title="Our approach" />
        <ol className="grid gap-8 md:grid-cols-4 md:gap-6">
          {process.map(([t, d], i) => (
            <li key={t} className="border-t-2 border-navy pt-5">
              <p className="text-sm font-semibold text-emerald-deep">Step {i + 1}</p>
              <h3 className="mt-1 text-[19px] font-semibold">{t}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-slate">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap grid gap-10 pt-20 md:pt-28 md:grid-cols-2 md:gap-16">
        <div>
          <h2 className="text-[26px] font-semibold md:text-[30px]">What to expect</h2>
          <ul className="mt-5 space-y-3 text-[16px] leading-relaxed">
            {expect.map((e) => <li key={e} className="flex gap-3"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald" aria-hidden />{e}</li>)}
          </ul>
        </div>
        <div>
          <h2 className="text-[26px] font-semibold md:text-[30px]">What counselling is not</h2>
          <ul className="mt-5 space-y-3 text-[16px] leading-relaxed">
            {not.map((e) => <li key={e} className="flex gap-3"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate" aria-hidden />{e}</li>)}
          </ul>
        </div>
      </section>

      <section className="wrap grid gap-10 pt-20 md:pt-28 lg:grid-cols-12 lg:gap-16">
        <h2 className="max-w-[12ch] text-[28px] font-semibold leading-[1.15] md:text-[36px] lg:col-span-4">Common questions</h2>
        <div className="lg:col-span-8"><Faq items={faqItems} /></div>
      </section>

      <section id="book" className="wrap scroll-mt-24 pt-20 md:pt-28">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <h2 className="max-w-[12ch] text-[28px] font-semibold leading-[1.15] md:text-[36px]">Request a counselling call</h2>
            <p className="mt-4 text-[16px] leading-relaxed text-slate">Share the basics and we will call you back.</p>
          </div>
          <div className="rounded-2xl border border-line bg-white p-6 md:p-9 lg:col-span-6">
            <StepForm def={quickForm} />
          </div>
        </div>
      </section>
    </>
  );
}
