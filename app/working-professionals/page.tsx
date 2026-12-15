import Link from "next/link";
import type { Metadata } from "next";
import StepForm from "@/components/forms/StepForm";
import Faq from "@/components/ui/Faq";
import { SectionHead } from "@/components/ui";
import { faqByTopics } from "@/lib/data/content";
import { professionalForm } from "@/lib/forms";
import { faqPageJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Career guidance for working professionals",
  description: "Explore MBA and Executive MBA, online degrees, certifications and career transition options designed around a working schedule.",
  alternates: { canonical: "/working-professionals" },
};

const services = [
  ["Career advancement", "Explore qualifications and learning pathways aligned with your next role.", "/courses?discipline=management"],
  ["Higher education", "MBA, Executive MBA, postgraduate and other relevant programmes.", "/courses?level=Postgraduate"],
  ["Online and flexible learning", "Programmes that fit around work and personal commitments.", "/courses?mode=Online"],
  ["Career transition", "Clarify transferable skills and investigate education pathways for a possible change.", "/resources/career-switch-without-starting-over"],
  ["Upskilling and certifications", "Identify learning options relevant to your goals.", "/courses?discipline=professional-programmes"],
  ["Leadership development", "Management, leadership and executive education programmes.", "/courses?level=Executive%20programme"],
];

const journey = [
  "Understand your current role, experience and educational background.",
  "Discuss your career goals, challenges and preferred timeline.",
  "Identify qualification or skill gaps relevant to the stated goal.",
  "Shortlist suitable programmes and compare format, duration, eligibility and fees.",
  "Support your application and enrolment if you choose to proceed.",
];

export default function Professionals() {
  const faqItems = faqByTopics(["Working professional programmes", "Online and distance education", "Counselling fees", "Guarantees"]);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageJsonLd(faqItems)) }}
      />
      <section className="border-b border-line bg-navy text-white">
        <div className="wrap py-14 md:py-24">
          <h1 className="max-w-[20ch] text-[36px] font-semibold leading-[1.06] tracking-[-0.03em] !text-white md:text-[56px]">
            Feeling stuck in your career? It may be time for your next move.
          </h1>
          <p className="mt-6 max-w-[58ch] text-[18px] leading-relaxed text-white/75">
            Whether you want to move into leadership, pursue higher education, switch careers or upgrade your skills, we'll help you explore practical learning and career-development options.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#enquire" className="btn btn-onDark !min-h-12 !px-6">Plan Your Next Career Move</a>
            <Link href="/courses?mode=Online" className="btn btn-outlineDark !min-h-12 !px-6">Browse online programmes</Link>
          </div>
        </div>
      </section>

      <section id="services" className="wrap scroll-mt-24 pt-20">
        <SectionHead title="Where we can help" />
        <ul className="grid border-l border-t border-line md:grid-cols-2 lg:grid-cols-3">
          {services.map(([t, d, h]) => (
            <li key={t} className="border-b border-r border-line">
              <Link href={h} className="block h-full p-6 transition-colors hover:bg-mist">
                <h3 className="text-[18px] font-semibold">{t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate">{d}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap grid gap-10 pt-20 md:pt-28 lg:grid-cols-12 lg:gap-16">
        <h2 className="max-w-[12ch] text-[28px] font-semibold leading-[1.15] md:text-[36px] lg:col-span-4">How a counselling conversation goes</h2>
        <ol className="divide-y divide-line border-y border-line lg:col-span-8">
          {journey.map((t, i) => (
            <li key={t} className="flex gap-5 py-5">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-mist text-sm font-semibold text-navy">{i + 1}</span>
              <p className="text-[17px] leading-relaxed">{t}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap grid gap-10 pt-20 md:pt-28 lg:grid-cols-12 lg:gap-16">
        <h2 className="max-w-[12ch] text-[28px] font-semibold leading-[1.15] md:text-[36px] lg:col-span-4">Questions from working professionals</h2>
        <div className="lg:col-span-8">
          <Faq items={faqItems} />
        </div>
      </section>

      <section id="enquire" className="wrap scroll-mt-24 pt-20 md:pt-28">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <h2 className="max-w-[12ch] text-[28px] font-semibold leading-[1.15] md:text-[36px]">Tell us where you want to go</h2>
            <p className="mt-4 text-[16px] leading-relaxed text-slate">Three short steps. A counsellor will call you at a time that suits.</p>
            <p className="mt-4 text-sm leading-relaxed text-slate">Guidance does not guarantee admission, employment or salary increases.</p>
          </div>
          <div className="rounded-2xl border border-line bg-white p-6 md:p-9 lg:col-span-8">
            <StepForm def={professionalForm} />
          </div>
        </div>
      </section>
    </>
  );
}
