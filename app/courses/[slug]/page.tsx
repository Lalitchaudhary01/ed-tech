import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRight, ChevronRight } from "lucide-react";
import { courses, getCourse, getCourseCareerPaths, relatedCourses } from "@/lib/data/courses";
import { site } from "@/lib/site";
import { disciplines, formatDuration } from "@/lib/data/categories";
import { getUniversity } from "@/lib/data/universities";
import { getInstitutionsOfferingCourseKeywords } from "@/lib/services/institutions-store";
import { faqByTopics } from "@/lib/data/content";
import { breadcrumbJsonLd, courseJsonLd, faqPageJsonLd } from "@/lib/seo";
import { CourseCard, DemoNotice, PartnerBadge, Pill } from "@/components/ui";
import Faq from "@/components/ui/Faq";
import PageViewTracker from "@/components/privacy/PageViewTracker";
import CompareToggleButton from "@/components/directory/CompareToggleButton";
import EnquiryButton from "@/components/forms/EnquiryButton";
import WhatsAppEnquiryButton from "@/components/forms/WhatsAppEnquiryButton";

export const dynamicParams = false;
export const generateStaticParams = () => courses.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = getCourse(slug);
  if (!c) return {};
  return { title: c.title, description: c.overview, alternates: { canonical: `/courses/${c.slug}` } };
}

const process = [
  ["Check eligibility", "Confirm entry requirements and any entrance exam for your shortlisted institutions."],
  ["Shortlist institutions", "Compare mode, location, cost and admission route with a counsellor."],
  ["Prepare documents", "Marksheets, identity proof, photographs and any category or work-experience documents."],
  ["Apply and follow up", "Submit applications before deadlines and track each institution's response."],
  ["Confirm admission", "Respond to the offer, pay fees to the institution directly and complete enrolment."],
];

export default async function CoursePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getCourse(slug);
  if (!c) notFound();
  const unis = c.universities.map(getUniversity).filter(Boolean) as NonNullable<ReturnType<typeof getUniversity>>[];
  const disc = disciplines.find((d) => d.slug === c.discipline)!;
  const countriesLabel = "India";
  const keywordMap: Record<string, string[]> = {
    "management": ["management", "mba", "pgdm", "business administration"],
    "engineering-technology": ["engineering", "technology", "mechanical", "computer science", "electronics", "civil"],
    "it-computer-applications": ["computer applications", "mca", "bca", "cloud", "data"],
    "design-creative-arts": ["design", "applied arts"],
  };
  const apiInstitutions = getInstitutionsOfferingCourseKeywords(
    keywordMap[c.discipline] ?? [c.title.split("(")[0].trim()],
    6,
  );
  const facts: [string, string][] = [
    ["Level", c.level],
    ["Duration", formatDuration(c.months)],
    ["Study mode", c.modes.join(", ")],
    ["Location scope", "India"],
  ];

  const careerPaths = getCourseCareerPaths(c);
  const courseFaqs = faqByTopics(["Course selection", "Eligibility", "Online and distance education", "Admission assistance"]).slice(0, 4);

  const schemas = [
    courseJsonLd(c, unis),
    breadcrumbJsonLd([
      { name: "Courses", path: "/courses" },
      { name: disc.name, path: `/courses?discipline=${c.discipline}` },
      { name: c.title, path: `/courses/${c.slug}` },
    ]),
    ...(courseFaqs.length > 0 ? [faqPageJsonLd(courseFaqs)] : []),
  ];

  return (
    <>
      <PageViewTracker event="course_detail_view" slug={c.slug} title={c.title} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
      />
      <section className="border-b border-line bg-mist">
        <div className="wrap py-10 md:py-14">
          <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-1.5 text-sm text-slate">
            <Link href="/courses" className="hover:text-navy">Courses</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <Link href={`/courses?discipline=${c.discipline}`} className="hover:text-navy">{disc.name}</Link>
          </nav>
          <div className="flex flex-wrap gap-1.5">
            <Pill tone="green">{c.level}</Pill>
            {c.modes.map((m) => <Pill key={m}>{m}</Pill>)}
          </div>
          <h1 className="mt-4 max-w-[24ch] text-[32px] font-semibold leading-[1.1] md:text-[46px]">{c.title}</h1>
          <p className="mt-4 max-w-[62ch] text-[18px] leading-relaxed text-slate">{c.overview}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <WhatsAppEnquiryButton
              kind="course"
              courseName={c.title}
              country={countriesLabel}
              studyMode={c.modes.join(", ")}
              location="course_hero"
              className="btn bg-[#128C7E] text-white hover:bg-[#0f766a]"
            >
              Enquire on WhatsApp
            </WhatsAppEnquiryButton>
            <EnquiryButton className="btn btn-primary" note={`Interested in ${c.title}`}>
              Request Guidance Call
            </EnquiryButton>
          </div>
        </div>
      </section>

      <div className="wrap grid gap-12 py-12 lg:grid-cols-12 lg:gap-16 lg:py-16">
        <div className="space-y-14 lg:col-span-8">
          <section aria-labelledby="overview">
            <h2 id="overview" className="text-2xl font-semibold">Course overview</h2>
            <dl className="mt-5 grid grid-cols-2 border-l border-t border-line md:grid-cols-4">
              {facts.map(([k, v]) => (
                <div key={k} className="border-b border-r border-line p-4">
                  <dt className="text-sm text-slate">{k}</dt>
                  <dd className="mt-1 font-semibold text-navy">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="prose-copy mt-6">
              <p>
                Within <strong>{disc.name}</strong>, {c.title} spans {formatDuration(c.months)} in{" "}
                {c.modes.join(" / ").toLowerCase()} delivery across {countriesLabel}. Syllabi, core electives and assessment weights vary by institution, so advisors review programme handbooks directly with shortlisted applicants.
              </p>
              {c.scheduleNote && <p><strong>Format &amp; schedule:</strong> {c.scheduleNote}</p>}
            </div>
          </section>

          {c.specialisations && c.specialisations.length > 0 && (
            <section aria-labelledby="specs">
              <h2 id="specs" className="text-2xl font-semibold">Common specialisations</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {c.specialisations.map((s) => (
                  <li key={s} className="rounded-lg border border-line bg-mist/60 px-3.5 py-2 text-sm font-medium text-navy">
                    {s}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section aria-labelledby="elig">
            <h2 id="elig" className="text-2xl font-semibold">Eligibility</h2>
            <p className="mt-4 max-w-[62ch] text-[16px] leading-[1.7]">{c.eligibility}</p>
            {c.entranceExams && c.entranceExams.length > 0 && (
              <div className="mt-4">
                <p className="text-sm font-semibold text-navy">Entrance routes commonly considered:</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {c.entranceExams.map((ex) => <Pill key={ex}>{ex}</Pill>)}
                </div>
              </div>
            )}
            <p className="mt-3 text-sm text-slate">This is a typical requirement. Each institution sets its own criteria, so confirm before applying.</p>
          </section>

          <section aria-labelledby="fees">
            <h2 id="fees" className="text-2xl font-semibold">Fees</h2>
            {c.fee ? (
              <p className="mt-4 text-[16px]">{c.fee.label} <span className="text-sm text-slate">(verified {c.fee.verifiedOn})</span></p>
            ) : (
              <p className="mt-4 max-w-[62ch] text-[16px] leading-[1.7]">
                Verified fee information is not available for this course yet. We only show fees once they are confirmed and date-stamped. A counsellor can share current fee details for your shortlisted institutions.
              </p>
            )}
          </section>

          <section aria-labelledby="unis">
            <h2 id="unis" className="text-2xl font-semibold">Featured Indian Universities</h2>
            <ul className="mt-5 divide-y divide-line border-y border-line">
              {unis.map((u) => (
                <li key={u.slug}>
                  <Link href={`/universities/${u.slug}`} className="group flex flex-col gap-2 py-4 md:flex-row md:items-center md:justify-between">
                    <span>
                      <span className="block text-[17px] font-semibold text-navy">{u.name}</span>
                      <span className="text-sm text-slate">{u.city}, {u.state}</span>
                    </span>
                    <span className="flex items-center gap-4">
                      <PartnerBadge u={u} />
                      <ArrowRight size={17} className="text-slate transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            {apiInstitutions.total > 0 && (
              <div className="mt-6 rounded-2xl border border-line bg-mist/60 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-navy">
                    AICTE Directory Institutions Offering Related Branches ({apiInstitutions.total.toLocaleString("en-IN")})
                  </h3>
                  <Link href="/colleges" className="text-xs font-semibold text-emerald-deep hover:underline">
                    Browse College Directory →
                  </Link>
                </div>
                <ul className="mt-3 divide-y divide-line border-t border-line">
                  {apiInstitutions.items.map((inst) => (
                    <li key={inst.id}>
                      <Link
                        href={inst.entityKind === "college" ? `/colleges/${inst.slug}` : `/universities/${inst.slug}`}
                        className="flex items-center justify-between gap-3 py-2.5 text-sm hover:text-emerald-deep"
                      >
                        <span>
                          <span className="font-semibold text-navy">{inst.name}</span>{" "}
                          <span className="text-xs text-slate">({inst.district}, {inst.state})</span>
                        </span>
                        <span className="text-xs text-slate shrink-0">Checked {inst.lastVerified}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          <section aria-labelledby="careers">
            <h2 id="careers" className="text-2xl font-semibold">Career directions</h2>
            <p className="mt-3 max-w-[62ch] text-[15px] leading-relaxed text-slate">
              Typical roles graduates in this discipline explore. {site.name} does not guarantee job placement or salary outcomes.
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {careerPaths.map((role) => (
                <li key={role} className="rounded-lg border border-line bg-white px-3.5 py-2 text-sm font-medium text-navy">
                  {role}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="apply">
            <h2 id="apply" className="text-2xl font-semibold">Application process</h2>
            <ol className="mt-5 space-y-4">
              {process.map(([t, d], i) => (
                <li key={t} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-mist text-sm font-semibold text-navy">{i + 1}</span>
                  <div>
                    <h3 className="font-semibold">{t}</h3>
                    <p className="mt-0.5 text-[15px] text-slate">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="course-faq">
            <h2 id="course-faq" className="text-2xl font-semibold">Questions about this course</h2>
            <div className="mt-5">
              <Faq items={courseFaqs} defaultOpen={null} />
            </div>
          </section>

          <section aria-labelledby="related">
            <h2 id="related" className="text-2xl font-semibold">Related courses</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {relatedCourses(c, 2).map((r) => <CourseCard key={r.slug} c={r} />)}
            </div>
          </section>
          <DemoNotice />
        </div>

        <aside className="lg:col-span-4">
          <div className="space-y-4 lg:sticky lg:top-24">
            <div className="rounded-2xl border border-line p-6">
              <h2 className="text-lg font-semibold">Request counselling</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-slate">Talk to a counsellor about {c.title} and whether it fits your goals.</p>
              <div className="mt-5 space-y-2.5">
                <WhatsAppEnquiryButton
                  kind="course"
                  courseName={c.title}
                  country={countriesLabel}
                  studyMode={c.modes.join(", ")}
                  location="course_sidebar"
                  className="btn w-full bg-[#128C7E] text-white hover:bg-[#0f766a]"
                >
                  Enquire on WhatsApp
                </WhatsAppEnquiryButton>
                <EnquiryButton className="btn btn-primary w-full" note={`Interested in ${c.title}`}>
                  Request Counselling
                </EnquiryButton>
                <CompareToggleButton kind="course" slug={c.slug} label={c.title} variant="button" />
              </div>
              <Link href="/compare?tab=courses" className="mt-3 block text-center text-xs font-medium text-emerald-deep hover:text-navy">
                Open comparison view →
              </Link>
            </div>
            <div className="rounded-2xl bg-emerald-tint p-6">
              <h2 className="text-base font-semibold">Not sure which course is right for you?</h2>
              <p className="mt-2 text-[15px] text-ink/75">We&apos;ll help you compare options before you decide.</p>
              <EnquiryButton className="btn btn-secondary mt-4 w-full !bg-white" note="Not sure which course is right for me">
                Ask a counsellor
              </EnquiryButton>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
