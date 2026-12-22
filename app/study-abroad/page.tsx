import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, ExternalLink, FileCheck2, Globe2, GraduationCap, Landmark } from "lucide-react";
import EnquiryButton from "@/components/forms/EnquiryButton";
import WhatsAppEnquiryButton from "@/components/forms/WhatsAppEnquiryButton";
import Faq from "@/components/ui/Faq";
import { DemoNotice, SectionHead } from "@/components/ui";
import type { Faq as FaqItem } from "@/lib/data/content";
import { breadcrumbJsonLd, faqPageJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Study Abroad — UK, Canada, Australia & Germany",
  description:
    "Explore UK, Canada, Australia and Germany study destinations with programme options, admission checklists, official visa sources and WhatsApp guidance.",
  alternates: { canonical: "/study-abroad" },
};

const DESTINATIONS = [
  {
    country: "United Kingdom",
    guideHref: "/study-in-uk",
    uniSlug: "university-of-manchester",
    uniName: "The University of Manchester",
    overview:
      "Home to 1-year taught postgraduate Master's degrees (MSc, MBA, MA) and 3-year undergraduate honours pathways across September and January intakes.",
    popularProgrammes: ["MS in Computer Science", "MSc Data & Computing", "MBA / Management", "Undergraduate Honours"],
    requirements: "Recognised Indian bachelor's or Class 12 marks, English proficiency (IELTS/TOEFL/PTE) and Academic Statement of Purpose.",
    guidance: "Prepare transcripts and SOP 8–10 months prior to September or January entry; CAS is issued by the university after offer confirmation.",
    visaName: "UK Student Visa (GOV.UK)",
    visaUrl: "https://www.gov.uk/student-visa",
  },
  {
    country: "Canada",
    guideHref: "/study-in-canada",
    uniSlug: "university-of-toronto",
    uniName: "University of Toronto",
    overview:
      "Offers undergraduate degrees, postgraduate diplomas and MS/MBA tracks across public universities and colleges with co-op study options.",
    popularProgrammes: ["MS in Computer Science", "Graduate Diplomas", "MBA / Business", "B.Tech / Engineering"],
    requirements: "Academic transcripts, English test scores, Provincial Attestation Letter (where required) and financial documentation.",
    guidance: "Align Fall (Sept) or Winter (Jan) deadlines early and review DLI status directly on official Canadian government portals.",
    visaName: "Study Permit (IRCC Canada)",
    visaUrl: "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html",
  },
  {
    country: "Australia",
    guideHref: "/study-in-australia",
    uniSlug: "university-of-melbourne",
    uniName: "The University of Melbourne",
    overview:
      "Known for MS, engineering, IT, health sciences and business degrees with February and July main intakes across metropolitan institutions.",
    popularProgrammes: ["MS in Computer Science", "Engineering & IT Master's", "MBA / Commerce", "Allied Health"],
    requirements: "Academic qualification parity, English language scores, Genuine Student (GS) requirement and Confirmation of Enrolment (CoE).",
    guidance: "Confirm offer conditions, Overseas Student Health Cover (OSHC) and CoE before lodging visa paperwork.",
    visaName: "Student Visa Subclass 500 (Home Affairs)",
    visaUrl: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500",
  },
  {
    country: "Germany",
    guideHref: "/study-in-germany",
    uniSlug: "technical-university-of-munich",
    uniName: "Technical University of Munich (TUM)",
    overview:
      "Strong focus on engineering, applied sciences, computing and management — including English-taught Master's and winter/summer intakes.",
    popularProgrammes: ["MS in Computer Science", "M.Tech / Automotive & Mechanical", "Engineering & Applied Sciences", "International MBA"],
    requirements: "Recognised degree qualification, APS India certificate, financial/blocked account proof and IELTS/TestDaF where applicable.",
    guidance: "Plan APS document verification early alongside uni-assist or direct university portal timelines for Winter (Oct) or Summer (Apr) entry.",
    visaName: "German National Visa (India Missions)",
    visaUrl: "https://india.diplo.de/in-en/service/-/2531188",
  },
] as const;

const ABROAD_FAQS: FaqItem[] = [
  {
    q: "When should I start preparing for Study Abroad intakes?",
    a: "Ideally 9 to 12 months before your target intake (September/October or January/February) so there is adequate time for English tests, APS/transcript verification, applications and visa steps.",
    topic: "Study abroad",
  },
  {
    q: "Does Yuktaro guarantee university admission or student visas?",
    a: "No. Yuktaro provides university discovery, application guidance and documentation support. Admission and visa decisions rest solely with the university and national immigration authority.",
    topic: "Study abroad",
  },
  {
    q: "Why do you link to official government visa pages instead of summarising visa fees?",
    a: "Visa fees, financial thresholds and immigration rules change frequently. Linking directly to GOV.UK, IRCC, Home Affairs Australia and German Missions ensures you check current authoritative rules.",
    topic: "Study abroad",
  },
  {
    q: "Can I discuss international options on WhatsApp first?",
    a: "Yes. Every destination section below includes a pre-filled WhatsApp enquiry button so you can message an advisor with your target country and course.",
    topic: "Admission assistance",
  },
];

export default function StudyAbroadPage() {
  const schemas = [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Study Abroad", path: "/study-abroad" },
    ]),
    faqPageJsonLd(ABROAD_FAQS),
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
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold">Study Abroad</p>
            <h1 className="mt-3 max-w-[19ch] text-[34px] font-bold leading-[1.08] !text-white md:text-[50px]">
              International education planned with realistic clarity.
            </h1>
            <p className="mt-5 max-w-[58ch] text-[17.5px] leading-relaxed text-white/80">
              Explore United Kingdom, Canada, Australia and Germany pathways — with programme types, admission requirements, placeholder university discovery and official government visa sources.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <WhatsAppEnquiryButton
                kind="course"
                courseName="Study Abroad (UG / PG / MS / MBA)"
                country="UK / Canada / Australia / Germany"
                studyMode="On-campus"
                location="study_abroad_hero"
                className="btn bg-[#128C7E] !min-h-12 !px-6 text-white hover:bg-[#0f766a]"
              >
                Enquire on WhatsApp
              </WhatsAppEnquiryButton>
              <EnquiryButton className="btn btn-gold !min-h-12 !px-6" note="Study abroad guidance">
                Get Free Guidance
              </EnquiryButton>
            </div>
            <p className="mt-4 text-xs text-white/60">
              Yuktaro provides education guidance only and does not guarantee admissions, scholarships or visas.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-white/15 bg-navy-sec p-2">
              <div className="relative aspect-[3/2] overflow-hidden rounded-2xl">
                <Image
                  src="/images/study-abroad.jpg"
                  alt="International university architecture and campus quad"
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

      <section className="wrap pt-14 md:pt-20" aria-labelledby="countries-h">
        <SectionHead
          eyebrow="Supported Destinations"
          title="Country guides, admission steps & WhatsApp guidance"
          intro="Compare destination expectations side by side and open official immigration portals directly."
        />

        <div className="mb-8 flex gap-2 overflow-x-auto pb-1">
          {DESTINATIONS.map((d) => (
            <a
              key={d.country}
              href={`#${d.country.toLowerCase().replace(/\s+/g, "-")}`}
              className="chip shrink-0"
            >
              {d.country}
            </a>
          ))}
        </div>

        <div className="space-y-8">
          {DESTINATIONS.map((d) => (
            <article
              id={d.country.toLowerCase().replace(/\s+/g, "-")}
              key={d.country}
              className="scroll-mt-24 rounded-3xl border border-line bg-white p-6 md:p-9"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-5">
                <div>
                  <h3 className="flex items-center gap-2.5 text-2xl font-bold text-navy md:text-[28px]">
                    <Globe2 size={22} className="text-emerald" aria-hidden="true" />
                    {d.country}
                  </h3>
                  <p className="mt-2 max-w-[68ch] text-[15.5px] leading-relaxed text-slate">{d.overview}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Link href={d.guideHref} className="btn btn-primary shrink-0 text-sm">
                    {d.country} Guide →
                  </Link>
                  <Link
                    href={`/universities?country=${encodeURIComponent(d.country)}`}
                    className="btn btn-secondary shrink-0 text-sm"
                  >
                    Listings
                  </Link>
                </div>
              </div>

              <div className="mt-6 grid gap-6 md:grid-cols-3">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-emerald">
                    Popular programmes
                  </h4>
                  <ul className="mt-2.5 space-y-1.5 text-sm text-ink">
                    {d.popularProgrammes.map((p) => (
                      <li key={p}>• {p}</li>
                    ))}
                  </ul>
                  <Link
                    href={`/courses?country=${encodeURIComponent(d.country)}`}
                    className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-navy hover:text-emerald"
                  >
                    Filter courses for {d.country} <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-emerald">
                    Admission requirements
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink/85">{d.requirements}</p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-emerald">
                    Application guidance
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink/85">{d.guidance}</p>
                  <p className="mt-3 text-xs text-slate">
                    Verified institution profile:{" "}
                    <Link href={`/universities/${d.uniSlug}`} className="font-semibold text-navy hover:underline">
                      {d.uniName}
                    </Link>
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
                <a
                  href={d.visaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-emerald"
                >
                  Official Visa Portal: {d.visaName}
                  <ExternalLink size={14} aria-hidden="true" />
                </a>

                <div className="flex flex-wrap gap-2.5">
                  <WhatsAppEnquiryButton
                    kind="course"
                    courseName={`Study Abroad Programme (${d.popularProgrammes[0]})`}
                    country={d.country}
                    studyMode="On-campus"
                    location={`study_abroad_${d.country.toLowerCase().replace(/\s+/g, "_")}`}
                    className="btn bg-[#128C7E] !min-h-10 !px-4 text-sm text-white hover:bg-[#0f766a]"
                  >
                    Enquire for {d.country} on WhatsApp
                  </WhatsAppEnquiryButton>
                  <EnquiryButton
                    className="btn btn-secondary !min-h-10 !px-4 text-sm"
                    note={`Study abroad guidance for ${d.country}`}
                  >
                    Book Guidance Call
                  </EnquiryButton>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8">
          <DemoNotice>
            Country university profiles shown above are development placeholders until verified international partner institutions are onboarded. We never publish unverified tuition, ranking or scholarship claims.
          </DemoNotice>
        </div>
      </section>

      <section className="wrap pt-14 md:pt-20">
        <div className="grid gap-8 rounded-3xl border border-line bg-mist p-7 md:grid-cols-12 md:p-10">
          <div className="md:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-emerald">Readiness Checklist</p>
            <h2 className="mt-2 text-[26px] font-bold leading-tight text-navy">
              Four core preparation stages
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-slate">
              Avoid last-minute intake pressure by structuring tests and transcripts early.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 md:col-span-7">
            {[
              [GraduationCap, "Eligibility & Shortlist", "Match academic grades and prerequisites with target country criteria."],
              [FileCheck2, "English & Aptitude Tests", "Plan IELTS, TOEFL, PTE, GRE or GMAT well ahead of deadlines."],
              [Landmark, "SOP, LOR & Verification", "Prepare attested transcripts, CV, references and APS check (for Germany)."],
              [ArrowRight, "Offer & Official Visa Check", "Review unconditional offers and follow official embassy visa instructions."],
            ].map(([Icon, title, desc]) => {
              const StepIcon = Icon as typeof GraduationCap;
              return (
                <div key={String(title)} className="rounded-2xl border border-line bg-white p-5">
                  <StepIcon size={18} className="text-navy" aria-hidden="true" />
                  <h3 className="mt-3 text-base font-bold text-navy">{title as string}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate">{desc as string}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="wrap grid gap-10 pt-14 md:pt-20 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-4">
          <h2 className="text-[28px] font-bold leading-[1.15] text-navy">Study abroad FAQs</h2>
          <p className="mt-3 text-[15.5px] text-slate">Honest answers on timelines, visas and application support.</p>
        </div>
        <div className="lg:col-span-8">
          <Faq items={ABROAD_FAQS} defaultOpen={0} />
        </div>
      </section>
    </>
  );
}
