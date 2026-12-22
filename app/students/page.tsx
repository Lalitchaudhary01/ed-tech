import Link from "next/link";
import type { Metadata } from "next";
import StepForm from "@/components/forms/StepForm";
import Faq from "@/components/ui/Faq";
import { SectionHead } from "@/components/ui";
import { disciplines } from "@/lib/data/categories";
import { faqByTopics } from "@/lib/data/content";
import { studentForm } from "@/lib/forms";
import { faqPageJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Student career counselling and admission guidance",
  description: "Choose the right course and college after Class 10, Class 12 or graduation. Eligibility-based shortlisting, fee awareness and application support.",
  alternates: { canonical: "/students" },
};

const audiences = [
  ["Class 10 students", "Understand streams and what each opens up later."],
  ["Class 12 students", "Match your marks, interests and budget to degree options."],
  ["Undergraduate applicants", "Compare programmes, entrance routes and campuses."],
  ["Postgraduate applicants", "Choose between specialisation, switching fields or working first."],
  ["Parents", "See the full picture of cost, eligibility and trade-offs in plain language."],
];

const areas = [
  ["Course selection", "course-selection", "We start with your interests, strengths and subjects, then map them to courses you could realistically pursue. You get a short list of fields and a clear reason for each, rather than a long brochure of options."],
  ["University shortlisting", "shortlisting", "We compare institutions on curriculum, mode, location, admission route and cost. Shortlists are based on your eligibility and preferences. If an institution is a partner, we say so and explain how that does or does not affect the advice."],
  ["Eligibility and fee awareness", "eligibility", "Each programme has entry requirements and a full cost. We help you read both, including entrance exams, deadlines, and fee items that are easy to miss. Fees are only shown on this site once verified."],
  ["Application assistance", "application", "We help prepare documents, complete application forms, and keep track of deadlines across the institutions you choose."],
  ["Admission support", "admission", "We follow up with institutions, help you respond to offers and counselling rounds, and support you through enrolment steps. Admission decisions always rest with the institution."],
];

const journey = [
  ["Tell us about you", "Share your qualification, interests and preferences."],
  ["Talk to a counsellor", "Discuss options and constraints on a call."],
  ["Receive a shortlist", "Get courses and institutions matched to your eligibility."],
  ["Apply with support", "Prepare documents and submit applications."],
  ["Follow up and enrol", "Track outcomes and complete enrolment."],
];

export default function Students() {
  const faqItems = faqByTopics(["Course selection", "University selection", "Eligibility", "Admission assistance", "Counselling fees", "Guarantees"]);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageJsonLd(faqItems)) }}
      />
      <section className="border-b border-line bg-mist">
        <div className="wrap grid gap-10 py-14 md:py-20 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-emerald">For Students</p>
            <h1 className="max-w-[18ch] text-[34px] font-bold leading-[1.08] tracking-[-0.025em] md:text-[50px]">
              Choose the right course and university with clarity.
            </h1>
            <p className="mt-6 max-w-[54ch] text-[18px] leading-relaxed text-slate">
              Honest, personalised guidance for students and parents, from your first degree choice to your admission letter.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#enquire" className="btn btn-primary !min-h-12 !px-6">Get Student Career Guidance</a>
              <Link href="/courses?level=Undergraduate" className="btn btn-secondary !min-h-12 !px-6">Browse courses</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap pt-20">
        <SectionHead title="Who this is for" />
        <ul className="grid divide-y divide-line border-y border-line md:grid-cols-5 md:divide-x md:divide-y-0">
          {audiences.map(([t, d]) => (
            <li key={t} className="py-6 md:px-5 md:first:pl-0 md:last:pr-0">
              <h3 className="text-[17px] font-semibold">{t}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-slate">{d}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap pt-20 md:pt-28">
        <SectionHead title="How we help" intro="Five parts of the admissions journey, and what we do in each." />
        <div className="divide-y divide-line border-y border-line">
          {areas.map(([t, id, d]) => (
            <div key={id} id={id} className="grid scroll-mt-28 gap-3 py-8 md:grid-cols-12 md:gap-10">
              <h3 className="text-[20px] font-semibold md:col-span-4">{t}</h3>
              <p className="max-w-[62ch] text-[16px] leading-[1.75] text-ink/85 md:col-span-8">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap pt-20 md:pt-28">
        <SectionHead title="Popular course categories" action={{ label: "All courses", href: "/courses" }} />
        <ul className="flex flex-wrap gap-2.5">
          {disciplines.map((d) => (
            <li key={d.slug}>
              <Link href={`/courses?discipline=${d.slug}`} className="chip hover:!border-emerald hover:!text-emerald-deep">{d.name}</Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-20 bg-mist py-20 md:mt-28">
        <div className="wrap">
          <SectionHead title="Your journey with us" />
          <ol className="relative grid gap-8 md:grid-cols-5 md:gap-5">
            {journey.map(([t, d], i) => (
              <li key={t}>
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-navy text-sm font-semibold text-white">{i + 1}</span>
                  {i < journey.length - 1 && <span className="hidden h-px flex-1 bg-navy/20 md:block" aria-hidden />}
                </div>
                <h3 className="text-[17px] font-semibold">{t}</h3>
                <p className="mt-2 pr-3 text-[15px] leading-relaxed text-slate">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap grid gap-10 pt-20 md:pt-28 lg:grid-cols-12 lg:gap-16">
        <h2 className="max-w-[12ch] text-[28px] font-semibold leading-[1.15] md:text-[36px] lg:col-span-4">Student and parent questions</h2>
        <div className="lg:col-span-8">
          <Faq items={faqItems} />
        </div>
      </section>

      <section id="enquire" className="wrap scroll-mt-24 pt-20 md:pt-28">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <h2 className="max-w-[12ch] text-[28px] font-semibold leading-[1.15] md:text-[36px]">Talk to a student counsellor</h2>
            <p className="mt-4 text-[16px] leading-relaxed text-slate">Three short steps. We use your answers only to prepare for the call.</p>
            <p className="mt-4 text-sm leading-relaxed text-slate">Counselling does not guarantee admission. Read our <Link href="/disclaimer" className="font-medium text-emerald-deep underline underline-offset-2">disclaimer</Link>.</p>
          </div>
          <div className="rounded-2xl border border-line bg-white p-6 md:p-9 lg:col-span-8">
            <StepForm def={studentForm} />
          </div>
        </div>
      </section>
    </>
  );
}
