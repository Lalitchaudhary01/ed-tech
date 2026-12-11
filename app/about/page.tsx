import Link from "next/link";
import type { Metadata } from "next";
import { PageHero, SectionHead } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About us",
  description: "Who we are, how we give advice, and how we handle relationships with institutions.",
  alternates: { canonical: "/about" },
};

const commitments = [
  ["Suitability first", "We recommend what fits your eligibility, goals and budget. Where we have a partnership with an institution, we say so."],
  ["Plain information", "We show eligibility, duration, mode and verified fees. If we cannot verify it, we leave it out."],
  ["No guarantees", "We never promise admission, placements, jobs or salary outcomes."],
  ["Your data, your call", "We ask for consent on every form, collect only what we need, and do not sell personal information."],
];

export default function About() {
  return (
    <>
      <PageHero title="Guidance you can check, from people who explain their reasoning." intro={`${site.name} helps students, parents and working professionals make education and career decisions, and helps institutions reach students who are a good fit.`} />

      <section className="wrap grid gap-10 pt-20 lg:grid-cols-12 lg:gap-16">
        <h2 className="max-w-[12ch] text-[28px] font-semibold leading-[1.15] md:text-[36px] lg:col-span-4">What we believe</h2>
        <div className="prose-copy lg:col-span-8">
          <p>Choosing a course is one of the larger financial and personal decisions a family makes, and most people make it with incomplete information. Brochures sell. Search results rank. Neither explains whether a path is realistic for you.</p>
          <p>Our job is to slow the decision down and make it clearer: what you are eligible for, what it really costs, how it is delivered, and what the trade-offs are. We work with institutions because students need a route to apply, and because institutions want students who are a good match. Both can be true while the student's interest comes first.</p>
        </div>
      </section>

      <section className="wrap pt-20 md:pt-28">
        <SectionHead title="Our commitments" />
        <ul className="grid border-l border-t border-line md:grid-cols-2">
          {commitments.map(([t, d]) => (
            <li key={t} className="border-b border-r border-line p-7">
              <h3 className="text-[19px] font-semibold">{t}</h3>
              <p className="mt-2 text-[16px] leading-relaxed text-slate">{d}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap pt-20 md:pt-28">
        <SectionHead title="Counsellors" intro="Counsellor profiles will be added here, with qualifications and areas of focus, once the team is confirmed." />
        <div className="rounded-xl border border-dashed border-slate/40 p-8 text-[15px] text-slate">Placeholder: team profiles to be provided by the business.</div>
      </section>

      <section className="wrap pt-20 md:pt-28">
        <div className="flex flex-col gap-5 rounded-2xl bg-mist p-8 md:flex-row md:items-center md:justify-between md:p-10">
          <div>
            <h2 className="text-[24px] font-semibold md:text-[28px]">Ready to talk it through?</h2>
            <p className="mt-2 text-slate">Speak with a counsellor, or read how we work with institutions.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="btn btn-primary">Contact us</Link>
            <Link href="/university-partners" className="btn btn-secondary">Partner with us</Link>
          </div>
        </div>
      </section>
    </>
  );
}
