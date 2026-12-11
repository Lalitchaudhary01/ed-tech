import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRight, ChevronRight } from "lucide-react";
import { courses, getCourse, relatedCourses } from "@/lib/data/courses";
import { disciplines, formatDuration } from "@/lib/data/categories";
import { getUniversity } from "@/lib/data/universities";
import { CourseCard, DemoNotice, PartnerBadge, Pill } from "@/components/ui";
import EnquiryButton from "@/components/EnquiryButton";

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
  const facts: [string, string][] = [
    ["Level", c.level], ["Duration", formatDuration(c.months)], ["Study mode", c.modes.join(", ")], ["Discipline", disc.name],
  ];

  return (
    <>
      <section className="border-b border-line bg-mist">
        <div className="wrap py-10 md:py-14">
          <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-1.5 text-sm text-slate">
            <Link href="/courses" className="hover:text-navy">Courses</Link><ChevronRight size={14} aria-hidden />
            <Link href={`/courses?discipline=${c.discipline}`} className="hover:text-navy">{disc.name}</Link>
          </nav>
          <div className="flex flex-wrap gap-1.5"><Pill tone="green">{c.level}</Pill>{c.modes.map((m) => <Pill key={m}>{m}</Pill>)}</div>
          <h1 className="mt-4 max-w-[24ch] text-[32px] font-semibold leading-[1.1] md:text-[46px]">{c.title}</h1>
          <p className="mt-4 max-w-[62ch] text-[18px] leading-relaxed text-slate">{c.overview}</p>
        </div>
      </section>

      <div className="wrap grid gap-12 py-12 lg:grid-cols-12 lg:gap-16 lg:py-16">
        <div className="space-y-14 lg:col-span-8">
          <section aria-labelledby="overview">
            <h2 id="overview" className="text-2xl font-semibold">Course overview</h2>
            <dl className="mt-5 grid grid-cols-2 border-l border-t border-line md:grid-cols-4">
              {facts.map(([k, v]) => (
                <div key={k} className="border-b border-r border-line p-4">
                  <dt className="text-sm text-slate">{k}</dt><dd className="mt-1 font-semibold text-navy">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="prose-copy mt-6">
              <p>{c.overview} Exact curriculum, specialisations and assessment differ by institution, so a counsellor will help you compare the syllabus of each shortlisted option.</p>
            </div>
          </section>

          <section aria-labelledby="elig">
            <h2 id="elig" className="text-2xl font-semibold">Eligibility</h2>
            <p className="mt-4 max-w-[62ch] text-[16px] leading-[1.7]">{c.eligibility}</p>
            <p className="mt-3 text-sm text-slate">This is a typical requirement. Each institution sets its own criteria, so confirm before applying.</p>
          </section>

          <section aria-labelledby="fees">
            <h2 id="fees" className="text-2xl font-semibold">Fees</h2>
            {c.fee ? (
              <p className="mt-4 text-[16px]">{c.fee.label} <span className="text-sm text-slate">(verified {c.fee.verifiedOn})</span></p>
            ) : (
              <p className="mt-4 max-w-[62ch] text-[16px] leading-[1.7]">Verified fee information is not available for this course yet. We only show fees once they are confirmed and date-stamped. A counsellor can share current fee details for your shortlisted institutions.</p>
            )}
          </section>

          <section aria-labelledby="unis">
            <h2 id="unis" className="text-2xl font-semibold">Available at</h2>
            <ul className="mt-5 divide-y divide-line border-y border-line">
              {unis.map((u) => (
                <li key={u.slug}>
                  <Link href={`/universities/${u.slug}`} className="group flex flex-col gap-2 py-4 md:flex-row md:items-center md:justify-between">
                    <span>
                      <span className="block text-[17px] font-semibold text-navy">{u.name}</span>
                      <span className="text-sm text-slate">{u.city}, {u.state}</span>
                    </span>
                    <span className="flex items-center gap-4"><PartnerBadge u={u} /><ArrowRight size={17} className="text-slate transition-transform group-hover:translate-x-0.5" aria-hidden /></span>
                  </Link>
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
                  <div><h3 className="font-semibold">{t}</h3><p className="mt-0.5 text-[15px] text-slate">{d}</p></div>
                </li>
              ))}
            </ol>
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
              <EnquiryButton className="btn btn-primary mt-5 w-full" note={`Interested in ${c.title}`}>Request Counselling</EnquiryButton>
            </div>
            <div className="rounded-2xl bg-emerald-tint p-6">
              <h2 className="text-base font-semibold">Not sure which course is right for you?</h2>
              <p className="mt-2 text-[15px] text-ink/75">We'll help you compare options before you decide.</p>
              <EnquiryButton className="btn btn-secondary mt-4 w-full !bg-white" note="Not sure which course is right for me">Ask a counsellor</EnquiryButton>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
