import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRight, Building2, GraduationCap, MapPin } from "lucide-react";
import {
  getAllIndianStatesSummary,
  getStateSummary,
  queryInstitutions,
} from "@/lib/services/institutions-store";
import { courses } from "@/lib/data/courses";
import { breadcrumbJsonLd, faqPageJsonLd } from "@/lib/seo";
import InstitutionCard from "@/components/directory/InstitutionCard";
import { CourseCard, SectionHead } from "@/components/ui";
import Faq from "@/components/ui/Faq";
import WhatsAppEnquiryButton from "@/components/forms/WhatsAppEnquiryButton";
import EnquiryButton from "@/components/forms/EnquiryButton";

export const dynamicParams = false;

export async function generateStaticParams() {
  return getAllIndianStatesSummary().map((s) => ({ state: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ state: string }> }): Promise<Metadata> {
  const { state } = await params;
  const summary = getStateSummary(state);
  if (!summary) return {};
  return {
    title: `Universities & Colleges in ${summary.name} — Courses & Admission Guide`,
    description: `Explore ${summary.universityCount} universities and ${summary.collegeCount.toLocaleString("en-IN")} colleges in ${summary.name}, India by institution type, course category and official verification status.`,
    alternates: { canonical: `/universities-in-india/${summary.slug}` },
  };
}

export default async function StateEducationPage({ params }: { params: Promise<{ state: string }> }) {
  const { state } = await params;
  const summary = getStateSummary(state);
  if (!summary) notFound();

  const stateUnis = queryInstitutions({ kind: "university", state: summary.name, limit: 6, sort: "priority" });
  const stateCols = queryInstitutions({ kind: "college", state: summary.name, limit: 6, sort: "programmes" });
  const allStates = getAllIndianStatesSummary().filter((s) => s.slug !== summary.slug).slice(0, 10);
  const sampleCourses = courses.filter((c) => c.featured).slice(0, 3);

  const stateFaqs = [
    {
      topic: summary.name,
      q: `How many universities and colleges are listed in ${summary.name}?`,
      a: `Yuktaro currently indexes ${summary.universityCount} university campuses and ${summary.collegeCount.toLocaleString("en-IN")} colleges in ${summary.name} sourced from official university websites and AICTE directory records.`,
    },
    {
      topic: summary.name,
      q: `How do admissions work across universities and colleges in ${summary.name}?`,
      a: `Admissions depend on institution category: central universities largely follow CUET/JEE/GATE, while state technical colleges and universities use national scores alongside state-level counselling portals.`,
    },
    {
      topic: summary.name,
      q: `Does Yuktaro verify approvals and fees for ${summary.name} institutions?`,
      a: `We publish official domains, established years and fee figures only once verified. Third-party AICTE directory records include last-verified dates so students know the source.`,
    },
  ];

  const schemas = [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Universities in India", path: "/universities-in-india" },
      { name: summary.name, path: `/universities-in-india/${summary.slug}` },
    ]),
    faqPageJsonLd(stateFaqs),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
      />

      <section className="border-b border-line bg-mist">
        <div className="wrap py-14 md:py-20">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-emerald">
            <MapPin size={14} aria-hidden="true" /> India State Directory · {summary.name}
          </p>
          <h1 className="mt-3 max-w-[24ch] text-[34px] font-bold leading-[1.08] text-navy md:text-[50px]">
            Universities &amp; Colleges in {summary.name}
          </h1>
          <p className="mt-4 max-w-[62ch] text-[17.5px] leading-relaxed text-slate">
            Discover {summary.universityCount} university{summary.universityCount === 1 ? "" : " campuses"} and {summary.collegeCount.toLocaleString("en-IN")} colleges in {summary.name} across engineering, management, computer applications and degree programmes.
          </p>

          <dl className="mt-8 grid max-w-[680px] grid-cols-3 gap-4 rounded-2xl border border-line bg-white p-5">
            <div>
              <dt className="text-xs font-medium text-slate">Universities Listed</dt>
              <dd className="mt-1 text-2xl font-bold text-navy">{summary.universityCount.toLocaleString("en-IN")}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate">Colleges Listed</dt>
              <dd className="mt-1 text-2xl font-bold text-navy">{summary.collegeCount.toLocaleString("en-IN")}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate">Course Fields</dt>
              <dd className="mt-1 text-2xl font-bold text-navy">{summary.courseCategories.length || "Multiple"}</dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={`/colleges?state=${encodeURIComponent(summary.name)}`} className="btn btn-primary !min-h-12 !px-6">
              Browse {summary.name} Colleges
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link href={`/universities?state=${encodeURIComponent(summary.name)}`} className="btn btn-secondary !min-h-12 !px-6">
              Browse {summary.name} Universities
            </Link>
            <WhatsAppEnquiryButton
              kind="course"
              courseName={`Admissions in ${summary.name}`}
              country="India"
              studyMode="On-campus / Online"
              location="state_page_hero"
              className="btn !min-h-12 !px-6 bg-[#128C7E] text-white hover:bg-[#0f766a]"
            >
              WhatsApp Advisor
            </WhatsAppEnquiryButton>
          </div>
        </div>
      </section>

      {summary.topCategories.length > 0 && (
        <section className="wrap pt-14 md:pt-18">
          <SectionHead
            eyebrow="Institution Breakdown"
            title={`Institution types in ${summary.name}`}
            intro="Count distribution separating degree-granting universities from affiliated and autonomous colleges."
          />
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {summary.topCategories.slice(0, 8).map((c) => (
              <div key={c.category} className="rounded-2xl border border-line bg-white p-5">
                <p className="text-sm font-semibold text-navy">{c.category}</p>
                <p className="mt-1 text-2xl font-bold text-emerald-deep">{c.count.toLocaleString("en-IN")}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {stateUnis.items.length > 0 && (
        <section className="wrap pt-16 md:pt-20">
          <SectionHead
            eyebrow="Universities"
            title={`Universities in ${summary.name}`}
            action={{ label: `All ${summary.name} universities`, href: `/universities?state=${encodeURIComponent(summary.name)}` }}
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {stateUnis.items.map((u) => (
              <InstitutionCard key={u.id} item={u} />
            ))}
          </div>
        </section>
      )}

      {stateCols.items.length > 0 && (
        <section className="wrap pt-16 md:pt-20">
          <SectionHead
            eyebrow="Colleges"
            title={`Featured colleges in ${summary.name}`}
            intro="Sorted by number of listed approved programmes. Filter by district inside the college directory."
            action={{ label: `All ${summary.collegeCount.toLocaleString("en-IN")} colleges`, href: `/colleges?state=${encodeURIComponent(summary.name)}` }}
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {stateCols.items.map((c) => (
              <InstitutionCard key={c.id} item={c} />
            ))}
          </div>
        </section>
      )}

      <section className="wrap pt-16 md:pt-20">
        <SectionHead
          eyebrow="Programmes"
          title="Popular degree guides"
          action={{ label: "Browse all courses", href: "/courses" }}
        />
        <div className="grid gap-5 md:grid-cols-3">
          {sampleCourses.map((c) => (
            <CourseCard key={c.slug} c={c} />
          ))}
        </div>
      </section>

      <section className="wrap pt-16 md:pt-20">
        <SectionHead eyebrow="Other Indian States" title="Explore more states & union territories" />
        <div className="flex flex-wrap gap-2.5">
          {allStates.map((s) => (
            <Link key={s.slug} href={`/universities-in-india/${s.slug}`} className="chip hover:!border-navy">
              <Building2 size={14} className="text-emerald" aria-hidden="true" />
              {s.name} ({s.totalCount.toLocaleString("en-IN")})
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap py-16 md:py-20">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <GraduationCap size={24} className="text-emerald" aria-hidden="true" />
            <h2 className="mt-3 text-2xl font-bold text-navy">{summary.name} admission FAQs</h2>
            <div className="mt-5">
              <EnquiryButton className="btn btn-primary" note={`Shortlisting in ${summary.name}`}>
                Request State Guidance Call
              </EnquiryButton>
            </div>
          </div>
          <div className="lg:col-span-8">
            <Faq items={stateFaqs} />
          </div>
        </div>
      </section>
    </>
  );
}
