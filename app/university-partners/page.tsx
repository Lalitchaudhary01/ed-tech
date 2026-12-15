import type { Metadata } from "next";
import StepForm from "@/components/forms/StepForm";
import { SectionHead } from "@/components/ui";
import { institutionForm } from "@/lib/forms";

export const metadata: Metadata = {
  title: "Partner with us: admission growth for institutions",
  description: "Structured student outreach, counselling, lead qualification and application coordination for colleges and universities.",
  alternates: { canonical: "/university-partners" },
};

const services = [
  ["Student outreach", "Reach prospective students and parents through counselling-led channels."],
  ["Enquiry generation", "Generate enquiries from people actively exploring your programmes."],
  ["Lead qualification", "Profile each student on eligibility, intent and fit before handing over."],
  ["Student counselling", "Advise students on suitability so applications are better matched."],
  ["Application coordination", "Help students complete forms and documents correctly."],
  ["Admission follow-up", "Track each application through to the institution's decision."],
  ["Performance reporting", "Share clear reporting on enquiries, applications and enrolments."],
];

const principles = [
  "Students are advised on suitability, not pushed towards a single institution.",
  "Partnerships are documented in a written agreement. We label a partner only when one is active.",
  "Commercial terms are agreed privately in a proposal and agreement. They are not published.",
];

export default function Partners() {
  return (
    <>
      <section className="border-b border-line bg-navy text-white">
        <div className="wrap py-14 md:py-24">
          <h1 className="max-w-[18ch] text-[36px] font-semibold leading-[1.06] tracking-[-0.03em] !text-white md:text-[56px]">Your trusted admission growth partner.</h1>
          <p className="mt-6 max-w-[60ch] text-[18px] leading-relaxed text-white/75">
            We work with educational institutions to connect with prospective students through structured outreach, student counselling, lead qualification and application coordination.
          </p>
          <a href="#partner-enquiry" className="btn btn-onDark mt-8 !min-h-12 !px-6">Start a partnership enquiry</a>
        </div>
      </section>

      <section className="wrap pt-20">
        <SectionHead title="What we do for institutions" />
        <ul className="grid border-l border-t border-line md:grid-cols-2 lg:grid-cols-3">
          {services.map(([t, d]) => (
            <li key={t} className="border-b border-r border-line p-6">
              <h3 className="text-[18px] font-semibold">{t}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-slate">{d}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap grid gap-10 pt-20 md:pt-28 lg:grid-cols-12 lg:gap-16">
        <h2 className="max-w-[14ch] text-[28px] font-semibold leading-[1.15] md:text-[36px] lg:col-span-4">How we work with partners</h2>
        <ul className="divide-y divide-line border-y border-line lg:col-span-8">
          {principles.map((p) => <li key={p} className="py-5 text-[17px] leading-relaxed">{p}</li>)}
        </ul>
      </section>

      <section id="partner-enquiry" className="wrap scroll-mt-24 pt-20 md:pt-28">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <h2 className="max-w-[12ch] text-[28px] font-semibold leading-[1.15] md:text-[36px]">Tell us about your institution</h2>
            <p className="mt-4 text-[16px] leading-relaxed text-slate">Our partnerships team will respond to your official email.</p>
          </div>
          <div className="rounded-2xl border border-line bg-white p-6 md:p-9 lg:col-span-8">
            <StepForm def={institutionForm} />
          </div>
        </div>
      </section>
    </>
  );
}
