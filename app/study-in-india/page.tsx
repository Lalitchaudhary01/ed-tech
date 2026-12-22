import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, BookOpen, CheckCircle2, GraduationCap, Laptop } from "lucide-react";
import EnquiryButton from "@/components/forms/EnquiryButton";
import StepForm from "@/components/forms/StepForm";
import Faq from "@/components/ui/Faq";
import { SectionHead } from "@/components/ui";
import { disciplines } from "@/lib/data/categories";
import { courses } from "@/lib/data/courses";
import type { Faq as FaqItem } from "@/lib/data/content";
import { studentForm } from "@/lib/forms";
import { CourseCard } from "@/components/ui";
import { breadcrumbJsonLd, faqPageJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Study in India — UG, PG & Online Programmes",
  description:
    "Explore undergraduate, postgraduate and online degree programmes across India with eligibility checks, side-by-side comparison and admission support.",
  alternates: { canonical: "/study-in-india" },
};

const INDIA_TRACKS = [
  {
    icon: GraduationCap,
    title: "Undergraduate Programmes (UG)",
    description:
      "Compare three- and four-year degrees across BBA, BCA, B.Tech, B.Com, BA, B.Sc, Law and Allied Health based on Class 12 eligibility and entrance routes.",
    href: "/courses?level=Undergraduate",
    cta: "Browse UG Courses",
  },
  {
    icon: BookOpen,
    title: "Postgraduate Programmes (PG)",
    description:
      "Evaluate MBA, MCA, M.Tech, M.Sc, LLM and specialised Master's programmes across national entrance pathways and merit criteria.",
    href: "/courses?level=Postgraduate",
    cta: "Browse PG Courses",
  },
  {
    icon: Laptop,
    title: "Online & Flexible Education",
    description:
      "Shortlist online MBA, online MCA, BBA and BCA degrees designed for flexibility alongside work or personal commitments.",
    href: "/courses?mode=Online",
    cta: "Browse Online Degrees",
  },
] as const;

const INDIA_FAQS: FaqItem[] = [
  {
    q: "How does Yuktaro shortlist colleges and universities in India?",
    a: "We start with your Class 12 or graduation stream, marks, entrance exam plans, preferred city/state and study mode, then help you compare eligible institutions side by side.",
    topic: "Study in India",
  },
  {
    q: "Are online and distance degrees recognised in India?",
    a: "Online and ODL programmes must hold valid UGC-DEB and statutory approvals for the current academic session. We disclose approval details only once verified for each institution.",
    topic: "Online and distance education",
  },
  {
    q: "Can an advisor help with entrance exam and document planning?",
    a: "Yes. Advisors help map relevant exams (such as CUET, JEE, CAT, CLAT or institute tests) and prepare academic marksheets and category/identity documents ahead of deadlines.",
    topic: "Admission assistance",
  },
  {
    q: "Does Yuktaro charge students for consultation?",
    a: "Initial guidance, shortlisting conversations and comparison support are free for students and families.",
    topic: "Counselling fees",
  },
];

const FEATURED_INDIA_COURSES = courses
  .filter((c) => ["mba-general-management", "btech-computer-science", "online-mba"].includes(c.slug))
  .slice(0, 3);

export default function StudyInIndiaPage() {
  const schemas = [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Study in India", path: "/study-in-india" },
    ]),
    faqPageJsonLd(INDIA_FAQS),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
      />

      <section className="border-b border-line bg-mist">
        <div className="wrap grid items-center gap-10 py-14 md:py-20 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-emerald">Study in India</p>
            <h1 className="mt-3 max-w-[19ch] text-[34px] font-bold leading-[1.08] text-navy md:text-[50px]">
              Indian higher education, compared with clarity.
            </h1>
            <p className="mt-5 max-w-[58ch] text-[17.5px] leading-relaxed text-slate">
              Navigate central, state, private and online universities across India. Review eligibility, learning formats and admission timelines before shortlisting.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <EnquiryButton className="btn btn-primary !min-h-12 !px-6" note="Study in India guidance">
                Get Free Guidance
              </EnquiryButton>
              <Link href="/universities?country=India" className="btn btn-secondary !min-h-12 !px-6">
                Explore Indian Universities
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-line bg-white p-2 shadow-sm">
              <div className="relative aspect-[3/2] overflow-hidden rounded-2xl">
                <Image
                  src="/images/study-india.jpg"
                  alt="Students collaborating at an Indian university library"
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

      <section className="wrap pt-16 md:pt-22">
        <SectionHead
          eyebrow="Degree Pathways"
          title="Undergraduate, Postgraduate and Online Education"
          intro="Choose the qualification level and delivery format that matches your academic stage and career schedule."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {INDIA_TRACKS.map((track) => (
            <article key={track.title} className="card-surface flex flex-col p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-gold">
                <track.icon size={20} aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-[19px] font-bold text-navy">{track.title}</h3>
              <p className="mt-2.5 flex-1 text-[15px] leading-relaxed text-slate">{track.description}</p>
              <Link href={track.href} className="btn btn-text mt-5 justify-start text-sm">
                {track.cta} <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap pt-16 md:pt-22">
        <SectionHead
          eyebrow="Explore By Stream"
          title="Disciplines across Indian institutions"
          action={{ label: "All courses", href: "/courses" }}
        />
        <ul className="flex flex-wrap gap-2.5">
          {disciplines.map((d) => (
            <li key={d.slug}>
              <Link href={`/courses?discipline=${d.slug}`} className="chip">
                {d.name}
              </Link>
            </li>
          ))}
        </ul>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
          {FEATURED_INDIA_COURSES.map((c) => (
            <CourseCard key={c.slug} c={c} />
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-2.5 border-t border-line pt-6">
          <Link href="/universities-in-india" className="chip">Universities in India</Link>
          <Link href="/government-universities-in-india" className="chip">Government &amp; Central Universities</Link>
          <Link href="/private-universities-in-india" className="chip">Private &amp; Deemed Universities</Link>
          <Link href="/online-universities-in-india" className="chip">Online Universities</Link>
          <Link href="/mba-admission" className="chip">MBA Admission</Link>
          <Link href="/bba-admission" className="chip">BBA Admission</Link>
        </div>
      </section>

      <section className="wrap pt-16 md:pt-22">
        <div className="rounded-3xl border border-line bg-mist/70 p-7 md:p-10">
          <h2 className="text-2xl font-bold text-navy md:text-3xl">Admission guidance for Indian universities</h2>
          <p className="mt-3 max-w-[64ch] text-[16px] leading-relaxed text-slate">
            We help you prepare accurately without false promises. Admission selection rests strictly with each institution.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "Academic & entrance eligibility checks",
              "Transparent fee breakdown awareness",
              "State, central & private seat pathways",
              "Application & document checklists",
            ].map((point) => (
              <li key={point} className="flex items-start gap-2 rounded-xl border border-line bg-white p-4 text-sm font-medium text-ink">
                <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap grid gap-10 pt-16 md:pt-22 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-4">
          <h2 className="text-[28px] font-bold leading-[1.15] text-navy">Questions about studying in India</h2>
          <p className="mt-3 text-[15.5px] text-slate">Key guidance on eligibility, recognition and application support.</p>
        </div>
        <div className="lg:col-span-8">
          <Faq items={INDIA_FAQS} defaultOpen={0} />
        </div>
      </section>

      <section id="enquire" className="wrap pt-16 md:pt-22">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <h2 className="text-[28px] font-bold leading-[1.15] text-navy">Request India admission guidance</h2>
            <p className="mt-3 text-[15.5px] text-slate">Share your stream and target intake for a personalised shortlist.</p>
          </div>
          <div className="rounded-2xl border border-line bg-white p-6 md:p-9 lg:col-span-8">
            <StepForm def={studentForm} />
          </div>
        </div>
      </section>
    </>
  );
}
