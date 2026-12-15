import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ChevronRight, ExternalLink, MapPin, ShieldCheck } from "lucide-react";
import { universities, getUniversity } from "@/lib/data/universities";
import { courses } from "@/lib/data/courses";
import { formatDuration } from "@/lib/data/categories";
import { faqByTopics } from "@/lib/data/content";
import { breadcrumbJsonLd, faqPageJsonLd, universityJsonLd } from "@/lib/seo";
import { CourseCard, DemoNotice, PartnerBadge, Pill } from "@/components/ui";
import Faq from "@/components/ui/Faq";
import PageViewTracker from "@/components/privacy/PageViewTracker";
import CompareToggleButton from "@/components/directory/CompareToggleButton";
import EnquiryButton from "@/components/forms/EnquiryButton";

export const dynamicParams = false;
export const generateStaticParams = () => universities.map((u) => ({ slug: u.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const u = getUniversity(slug);
  if (!u) return {};
  return { title: `${u.name}, ${u.city}`, description: u.overview, alternates: { canonical: `/universities/${u.slug}` } };
}

export default async function UniversityPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const u = getUniversity(slug);
  if (!u) notFound();
  const progs = courses.filter((c) => c.universities.includes(u.slug));
  const relatedProgs = courses
    .filter((c) => !c.universities.includes(u.slug) && c.modes.some((m) => u.modes.includes(m)))
    .slice(0, 2);
  const uniFaqs = faqByTopics(["University selection", "Admission assistance", "Eligibility", "Online and distance education"]).slice(0, 4);

  const schemas = [
    universityJsonLd(u),
    breadcrumbJsonLd([
      { name: "Universities", path: "/universities" },
      { name: u.name, path: `/universities/${u.slug}` },
    ]),
    ...(uniFaqs.length > 0 ? [faqPageJsonLd(uniFaqs)] : []),
  ];

  return (
    <>
      <PageViewTracker event="university_detail_view" slug={u.slug} title={u.name} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
      />
      <section className="border-b border-line bg-mist">
        <div className="wrap py-10 md:py-14">
          <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-1.5 text-sm text-slate">
            <Link href="/universities" className="hover:text-navy">Universities</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span>{u.state}</span>
          </nav>
          <PartnerBadge u={u} />
          <h1 className="mt-4 max-w-[24ch] text-[32px] font-semibold leading-[1.1] md:text-[46px]">{u.name}</h1>
          <p className="mt-4 flex items-center gap-1.5 text-[16px] text-slate">
            <MapPin size={16} aria-hidden="true" /> {u.city}, {u.state} <span className="mx-2">|</span> {u.type}
          </p>
        </div>
      </section>

      <div className="wrap grid gap-12 py-12 lg:grid-cols-12 lg:gap-16 lg:py-16">
        <div className="space-y-14 lg:col-span-8">
          <section aria-labelledby="ov">
            <h2 id="ov" className="text-2xl font-semibold">Overview</h2>
            <p className="mt-4 max-w-[62ch] text-[17px] leading-[1.7]">{u.overview}</p>
            <dl className="mt-6 grid grid-cols-1 gap-3 border-y border-line py-5 sm:grid-cols-2 md:grid-cols-4">
              <div>
                <dt className="text-xs font-medium text-slate">Location</dt>
                <dd className="mt-1 text-sm font-semibold text-navy">{u.city}, {u.state}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate">Institution type</dt>
                <dd className="mt-1 text-sm font-semibold text-navy">{u.type}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate">Established</dt>
                <dd className="mt-1 text-sm font-semibold text-navy">
                  {u.establishedYear ?? "Not verified"}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate">Official website</dt>
                <dd className="mt-1 text-sm font-semibold text-navy">
                  {u.websiteUrl ? (
                    <a
                      href={u.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-emerald-deep hover:underline"
                    >
                      Visit site <ExternalLink size={13} aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="font-normal text-slate">Official link pending verification</span>
                  )}
                </dd>
              </div>
            </dl>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-sm font-medium text-slate">Study modes:</span>
              {u.modes.map((m) => <Pill key={m}>{m}</Pill>)}
            </div>
          </section>

          <section aria-labelledby="acc">
            <h2 id="acc" className="text-2xl font-semibold">Approvals &amp; recognition</h2>
            {u.accreditations && u.accreditations.length > 0 ? (
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {u.accreditations.map((a) => (
                  <li key={a.body} className="rounded-xl border border-line bg-mist/50 p-4">
                    <div className="flex items-center gap-2 text-sm font-semibold text-navy">
                      <ShieldCheck size={16} className="text-emerald-deep" aria-hidden="true" />
                      {a.body}
                    </div>
                    <p className="mt-1 text-sm text-ink/85">{a.status}</p>
                    <p className="mt-1 text-xs text-slate">Verified {a.verifiedOn}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="mt-4 rounded-xl border border-line bg-mist/60 p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <Pill tone="amber">Verification pending</Pill>
                  <span className="text-sm font-medium text-navy">Regulatory approvals, NAAC grades, and rankings</span>
                </div>
                <p className="mt-2.5 max-w-[62ch] text-[15px] leading-relaxed text-ink/85">
                  We publish recognition, NAAC, UGC-DEB, or regulator claims only once they are verified and date-stamped for the current admission cycle. Ask a counsellor to check the current approval status for your programme and goal.
                </p>
              </div>
            )}
          </section>

          <section aria-labelledby="courses">
            <h2 id="courses" className="text-2xl font-semibold">Available courses</h2>
            <div className="mt-5 overflow-x-auto rounded-xl border border-line">
              <table className="w-full min-w-[560px] text-left text-[15px]">
                <caption className="sr-only">Courses at {u.name}</caption>
                <thead className="bg-mist text-sm text-slate">
                  <tr>
                    <th className="px-4 py-3 font-medium">Course</th>
                    <th className="px-4 py-3 font-medium">Level</th>
                    <th className="px-4 py-3 font-medium">Duration</th>
                    <th className="px-4 py-3 font-medium">Mode</th>
                    <th className="px-4 py-3 font-medium">Fee</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {progs.map((c) => (
                    <tr key={c.slug}>
                      <td className="px-4 py-3.5"><Link href={`/courses/${c.slug}`} className="font-semibold text-navy hover:text-emerald-deep">{c.title}</Link></td>
                      <td className="px-4 py-3.5">{c.level}</td>
                      <td className="px-4 py-3.5 tabular-nums">{formatDuration(c.months)}</td>
                      <td className="px-4 py-3.5">{c.modes.filter((m) => u.modes.includes(m)).join(", ") || c.modes.join(", ")}</td>
                      <td className="px-4 py-3.5 text-slate">{c.fee ? c.fee.label : "Not verified"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section aria-labelledby="elig">
            <h2 id="elig" className="text-2xl font-semibold">Eligibility requirements</h2>
            <p className="mt-4 max-w-[62ch] text-[16px] leading-[1.7]">
              Eligibility is set by the institution for each programme. Typical requirements are shown on every course page. A counsellor will confirm the current criteria before you apply.
            </p>
          </section>

          <section aria-labelledby="fees">
            <h2 id="fees" className="text-2xl font-semibold">Fee information</h2>
            <p className="mt-4 max-w-[62ch] text-[16px] leading-[1.7]">
              {u.verifiedOn
                ? `Fees were last verified on ${u.verifiedOn}.`
                : "Fee information has not been verified for this institution yet, so we do not display figures. A counsellor can share current details."}
            </p>
          </section>

          <section aria-labelledby="apply">
            <h2 id="apply" className="text-2xl font-semibold">Application process</h2>
            <p className="mt-4 max-w-[62ch] text-[16px] leading-[1.7]">{u.applicationNote}</p>
          </section>

          <section aria-labelledby="partner">
            <h2 id="partner" className="text-2xl font-semibold">Partnership status</h2>
            <p className="mt-4 max-w-[62ch] text-[16px] leading-[1.7]">
              {u.partner
                ? `We have a confirmed, active written partnership with ${u.name}. We may receive a fee from the institution for admissions we support. We still recommend programmes based on your suitability.`
                : `We do not have a confirmed partnership with ${u.name}. This is an information listing only.`}
            </p>
          </section>

          {relatedProgs.length > 0 && (
            <section aria-labelledby="related-courses">
              <h2 id="related-courses" className="text-2xl font-semibold">Related courses in similar formats</h2>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                {relatedProgs.map((c) => (
                  <CourseCard key={c.slug} c={c} />
                ))}
              </div>
            </section>
          )}

          <section aria-labelledby="uni-faq">
            <h2 id="uni-faq" className="text-2xl font-semibold">Questions about institution selection</h2>
            <div className="mt-5">
              <Faq items={uniFaqs} defaultOpen={null} />
            </div>
          </section>

          <DemoNotice />
        </div>

        <aside className="lg:col-span-4">
          <div className="space-y-4 lg:sticky lg:top-24">
            <div className="rounded-2xl border border-line p-6">
              <h2 className="text-lg font-semibold">Enquire about {u.name}</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-slate">Ask about eligibility, fees and the application process.</p>
              <div className="mt-5 space-y-2.5">
                <EnquiryButton className="btn btn-primary w-full" note={`Interested in ${u.name}`}>
                  Request Counselling
                </EnquiryButton>
                <CompareToggleButton kind="university" slug={u.slug} label={u.name} variant="button" />
              </div>
              <Link href="/compare?tab=universities" className="mt-3 block text-center text-xs font-medium text-emerald-deep hover:text-navy">
                Open comparison view →
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
