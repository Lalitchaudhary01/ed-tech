import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import StepForm from "@/components/forms/StepForm";
import Faq from "@/components/ui/Faq";
import { SectionHead } from "@/components/ui";
import { faqByTopics } from "@/lib/data/content";
import { professionalForm } from "@/lib/forms";
import { breadcrumbJsonLd, faqPageJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "For Working Professionals — Online MBA, Online MCA & Executive Programmes",
  description:
    "Compare Online MBA, Online MCA, Executive Programmes and Professional Certifications tailored for working professionals.",
  alternates: { canonical: "/working-professionals" },
};

const SERVICES = [
  ["Online MBA", "Two-year postgraduate management degrees with weekend live sessions and recorded modules.", "/courses?q=Online+MBA"],
  ["Online MCA", "Applied computing, cloud and software engineering tracks built around a full-time work schedule.", "/courses?q=MCA"],
  ["Executive Programmes", "Blended and weekend executive MBA or leadership diplomas for experienced managers.", "/courses?level=Executive%20programme"],
  ["Professional Certifications", "Focused 6–12 month credentials in analytics, project management and digital skills.", "/courses?discipline=professional-programmes"],
  ["Career Development & Switching", "Identify transferable experience and practical education bridges without starting over.", "/resources/career-switch-without-starting-over"],
  ["UGC-Entitled Online Universities", "Compare Indian online degree providers with transparent statutory disclosures.", "/online-universities-in-india"],
] as const;

const JOURNEY = [
  "Understand your current role, experience and educational background.",
  "Discuss your career goals, schedule constraints and preferred timeline.",
  "Shortlist UGC-aligned online, blended or executive programmes.",
  "Compare format, duration, eligibility and verified fees before committing.",
  "Support your application and enrolment once you decide.",
] as const;

export default function ProfessionalsPage() {
  const faqItems = faqByTopics([
    "Working professional programmes",
    "Online and distance education",
    "Counselling fees",
    "Guarantees",
  ]);
  const schemas = [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "For Professionals", path: "/working-professionals" },
    ]),
    faqPageJsonLd(faqItems),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
      />
      <section className="bg-navy text-white">
        <div className="wrap grid items-center gap-10 py-14 md:py-20 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold">For Working Professionals</p>
            <h1 className="mt-3 max-w-[19ch] text-[34px] font-bold leading-[1.08] !text-white md:text-[50px]">
              Upskill, switch tracks or earn a degree while working.
            </h1>
            <p className="mt-5 max-w-[58ch] text-[17.5px] leading-relaxed text-white/80">
              Compare Online MBA, Online MCA, Executive Programmes and Professional Certifications designed around work and family commitments.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#enquire" className="btn btn-gold !min-h-12 !px-6">
                Plan Your Next Career Move
              </a>
              <Link href="/courses?mode=Online" className="btn btn-outlineDark !min-h-12 !px-6">
                Browse Online Programmes
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-white/15 bg-navy-sec p-2">
              <div className="relative aspect-[3/2] overflow-hidden rounded-2xl">
                <Image
                  src="/images/professionals-study.jpg"
                  alt="Working professionals planning executive and online higher education"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="wrap scroll-mt-24 pt-16 md:pt-22">
        <SectionHead
          eyebrow="Programmes & Tracks"
          title="Flexible pathways for career progression"
          intro="Filter online, hybrid and executive options designed for full-time working schedules."
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(([title, desc, href]) => (
            <Link key={title} href={href} className="card-surface block p-6">
              <h3 className="text-[19px] font-bold text-navy">{title}</h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-slate">{desc}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap grid gap-10 pt-16 md:pt-22 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-4">
          <h2 className="text-[28px] font-bold leading-[1.15] text-navy">How an advisor conversation helps</h2>
        </div>
        <ol className="divide-y divide-line border-y border-line lg:col-span-8">
          {JOURNEY.map((t, i) => (
            <li key={t} className="flex gap-5 py-5">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-mist text-sm font-bold text-navy">
                {i + 1}
              </span>
              <p className="text-[16.5px] leading-relaxed text-ink">{t}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap grid gap-10 pt-16 md:pt-22 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-4">
          <h2 className="text-[28px] font-bold leading-[1.15] text-navy">Questions from professionals</h2>
        </div>
        <div className="lg:col-span-8">
          <Faq items={faqItems} />
        </div>
      </section>

      <section id="enquire" className="wrap scroll-mt-24 pt-16 md:pt-22">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <h2 className="text-[28px] font-bold leading-[1.15] text-navy">Tell us where you want to go</h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-slate">Three short steps. Guidance never promises promotions or salary guarantees.</p>
          </div>
          <div className="rounded-2xl border border-line bg-white p-6 md:p-9 lg:col-span-8">
            <StepForm def={professionalForm} />
          </div>
        </div>
      </section>
    </>
  );
}
