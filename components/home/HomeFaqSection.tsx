import Link from "next/link";
import Faq from "@/components/ui/Faq";
import type { Faq as FaqItem } from "@/lib/data/content";

export const HOME_FAQS: FaqItem[] = [
  {
    q: "How does Yuktaro help me find the right university?",
    a: "We start with your current qualification, subject interests, preferred study mode and destination (India or abroad), then help you compare suitable programmes on eligibility, format and verified facts before you apply.",
    topic: "University selection",
  },
  {
    q: "What admission assistance does Yuktaro provide?",
    a: "Advisors assist with course and institution shortlisting, application timelines, required document checklists and follow-ups with institutions. Admission decisions always remain with the respective university.",
    topic: "Admission assistance",
  },
  {
    q: "How do I know if I am eligible for a course?",
    a: "Each course page lists typical academic and entrance requirements. Before you apply, an advisor confirms the institution's current intake criteria, including minimum marks, subjects or work experience.",
    topic: "Eligibility",
  },
  {
    q: "Are online MBA, MCA and working professional programmes valid?",
    a: "Validity depends on the university's statutory approvals and UGC-DEB / regulatory status for that cycle, as well as your specific employer or licensing goal. We publish approvals and fees only when verified.",
    topic: "Online and distance education",
  },
  {
    q: "What support is available for Study Abroad?",
    a: "We guide students through destination comparison (UK, Canada, Australia, Germany), academic entry prerequisites, intake timelines and official government visa information sources.",
    topic: "Study abroad",
  },
  {
    q: "How do university partnerships work on Yuktaro?",
    a: "Where Yuktaro holds a written partnership agreement with an institution, that profile is clearly marked 'Official Partner'. Partner status is disclosed transparently and never replaces student suitability.",
    topic: "University partnerships",
  },
];

export default function HomeFaqSection() {
  return (
    <section className="py-16 md:py-22" aria-labelledby="home-faq-h">
      <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-4">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-emerald">FAQs</p>
          <h2 id="home-faq-h" className="mt-2 text-[28px] font-bold leading-[1.15] text-navy md:text-[34px]">
            Common questions answered plainly
          </h2>
          <p className="mt-3 text-[15.5px] leading-relaxed text-slate">
            Everything you need to know about comparing universities, eligibility checks, study abroad and institutional partnerships.
          </p>
          <Link href="/contact" className="btn btn-text mt-5 text-sm">
            Still have a question? Contact us →
          </Link>
        </div>
        <div className="lg:col-span-8">
          <Faq items={HOME_FAQS} defaultOpen={0} />
        </div>
      </div>
    </section>
  );
}
