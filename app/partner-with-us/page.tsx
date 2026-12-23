import type { Metadata } from "next";
import { CheckCircle2, GraduationCap, Handshake, LineChart } from "lucide-react";
import StepForm from "@/components/forms/StepForm";
import { SectionHead } from "@/components/ui";
import { institutionForm } from "@/lib/forms";
import { breadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Partner With Us — Institutional Admissions Collaboration",
  description:
    "Connect with prospective students across India and online formats through counselling-led discovery, eligibility qualification and transparent partnership disclosure.",
  alternates: { canonical: "/partner-with-us" },
};

const BENEFITS = [
  {
    icon: GraduationCap,
    title: "Qualified Student Outreach",
    description: "Connect with prospective UG, PG and working professional applicants across India aligned with your entry requirements.",
  },
  {
    icon: Handshake,
    title: "Admission & Application Assistance",
    description: "Advisors assist shortlisted applicants with document readiness, deadline reminders and completed application submission.",
  },
  {
    icon: LineChart,
    title: "Transparent Partner Reporting",
    description: "Clear tracking across enquiries, applications and confirmed enrolments backed by written partnership agreements.",
  },
] as const;

const PRINCIPLES = [
  "Every active partner holds a written agreement and is transparently labelled 'Official Partner' on Yuktaro.",
  "Student recommendations remain eligibility- and suitability-led rather than promotional.",
  "Institutional approvals, fees and prospectus terms are published only when verified and date-stamped.",
] as const;

export default function PartnerWithUsPage() {
  const schema = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Partner With Us", path: "/partner-with-us" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <section className="bg-navy text-white">
        <div className="wrap py-16 md:py-22">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold">University Partnerships</p>
          <h1 className="mt-3 max-w-[20ch] text-[34px] font-bold leading-[1.08] !text-white md:text-[50px]">
            Let&apos;s Build Better Education Opportunities Together.
          </h1>
          <p className="mt-5 max-w-[60ch] text-[17.5px] leading-relaxed text-white/80">
            Yuktaro collaborates with Indian universities, autonomous colleges and UGC-entitled online institutions to deliver structured outreach, student counselling and reliable enrolment coordination.
          </p>
          <a href="#partner-enquiry" className="btn btn-gold mt-8 !min-h-12 !px-6">
            Become a University Partner
          </a>
        </div>
      </section>

      <section className="wrap pt-16 md:pt-22">
        <SectionHead
          eyebrow="Partnership Benefits"
          title="Built around fit, transparency and sustainable enrolments"
        />
        <div className="grid gap-5 md:grid-cols-3">
          {BENEFITS.map((b) => (
            <div key={b.title} className="rounded-2xl border border-line bg-white p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-mist text-navy">
                <b.icon size={20} aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-[19px] font-bold text-navy">{b.title}</h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-slate">{b.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap pt-16 md:pt-22">
        <div className="grid gap-8 rounded-3xl border border-line bg-mist p-7 md:grid-cols-12 md:p-10">
          <div className="md:col-span-4">
            <h2 className="text-[26px] font-bold leading-tight text-navy">How we partner with institutions</h2>
          </div>
          <ul className="space-y-4 md:col-span-8">
            {PRINCIPLES.map((p) => (
              <li key={p} className="flex items-start gap-3 text-[16px] leading-relaxed text-ink">
                <CheckCircle2 size={18} className="mt-1 shrink-0 text-emerald" aria-hidden="true" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="partner-enquiry" className="wrap scroll-mt-24 pt-16 md:pt-22">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <h2 className="text-[28px] font-bold leading-[1.15] text-navy">Submit a partnership enquiry</h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-slate">
              Share your institution details and target programmes. Our partnerships team will reply to your official email.
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-white p-6 md:p-9 lg:col-span-8">
            <StepForm def={institutionForm} />
          </div>
        </div>
      </section>
    </>
  );
}
