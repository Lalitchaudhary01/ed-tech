import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRight, ChevronRight, Database, ExternalLink, MapPin, ShieldCheck } from "lucide-react";
import { universities, getUniversity } from "@/lib/data/universities";
import { courses } from "@/lib/data/courses";
import { formatDuration } from "@/lib/data/categories";
import { faqByTopics } from "@/lib/data/content";
import {
  getAffiliatedColleges,
  getNormalizedInstitutionBySlug,
} from "@/lib/services/institutions-store";
import { breadcrumbJsonLd, faqPageJsonLd, universityJsonLd } from "@/lib/seo";
import { CourseCard, DemoNotice, PartnerBadge, Pill, UniversityMonogram } from "@/components/ui";
import { VerificationBadge } from "@/components/directory/InstitutionCard";
import Faq from "@/components/ui/Faq";
import PageViewTracker from "@/components/privacy/PageViewTracker";
import CompareToggleButton from "@/components/directory/CompareToggleButton";
import EnquiryButton from "@/components/forms/EnquiryButton";
import WhatsAppEnquiryButton from "@/components/forms/WhatsAppEnquiryButton";

export const dynamicParams = true;
export const revalidate = 86400;
export const generateStaticParams = () => universities.map((u) => ({ slug: u.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const curated = getUniversity(slug);
  const norm = getNormalizedInstitutionBySlug(slug);
  const target = curated ?? norm;
  if (!target) return {};
  return {
    title: `${target.name}, ${target.city}, ${target.state}`,
    description: target.overview,
    alternates: { canonical: `/universities/${target.slug}` },
  };
}

export default async function UniversityPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const u = getUniversity(slug);
  const norm = getNormalizedInstitutionBySlug(slug);

  if (!u && (!norm || norm.entityKind !== "university")) {
    notFound();
  }

  // Unified API university fallback (for the 580+ AICTE/state/deemed universities not hardcoded in universities.ts)
  if (!u && norm) {
    const affiliated = getAffiliatedColleges(norm.name, 9);
    const schema = breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Universities", path: "/universities" },
      { name: norm.state, path: `/universities-in-india/${norm.stateSlug}` },
      { name: norm.name, path: `/universities/${norm.slug}` },
    ]);

    return (
      <>
        <PageViewTracker event="university_detail_view" slug={norm.slug} title={norm.name} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
        <section className="border-b border-line bg-mist">
          <div className="wrap py-10 md:py-14">
            <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-sm text-slate">
              <Link href="/" className="hover:text-navy">Home</Link>
              <ChevronRight size={14} aria-hidden="true" />
              <Link href="/universities" className="hover:text-navy">Universities</Link>
              <ChevronRight size={14} aria-hidden="true" />
              <Link href={`/universities-in-india/${norm.stateSlug}`} className="hover:text-navy">{norm.state}</Link>
            </nav>

            <VerificationBadge item={norm} />
            <h1 className="mt-4 max-w-[26ch] text-[30px] font-bold leading-[1.1] text-navy md:text-[42px]">
              {norm.name}
            </h1>
            <p className="mt-3 flex flex-wrap items-center gap-2 text-[16px] text-slate">
              <MapPin size={16} aria-hidden="true" /> {norm.district}, {norm.state}, India <span>|</span> {norm.category}
            </p>
            <p className="mt-4 max-w-[64ch] text-[16.5px] leading-relaxed text-ink/85">{norm.overview}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <WhatsAppEnquiryButton
                kind="university"
                universityName={norm.name}
                country="India"
                state={norm.state}
                courseName={norm.programmes[0]?.name}
                location="university_hero"
                className="btn bg-[#128C7E] text-white hover:bg-[#0f766a]"
              >
                Enquire on WhatsApp
              </WhatsAppEnquiryButton>
              <EnquiryButton className="btn btn-primary" note={`Admission guidance for ${norm.name}`}>
                Get Free Guidance
              </EnquiryButton>
            </div>
          </div>
        </section>

        <div className="wrap grid gap-12 py-12 lg:grid-cols-12 lg:gap-16 lg:py-16">
          <div className="space-y-12 lg:col-span-8">
            <dl className="grid gap-4 border-y border-line py-5 sm:grid-cols-2 md:grid-cols-3">
              <div>
                <dt className="text-xs text-slate">Institution Category</dt>
                <dd className="mt-1 text-sm font-semibold text-navy">{norm.category}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate">Location</dt>
                <dd className="mt-1 text-sm font-semibold text-navy">{norm.district}, {norm.state}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate">Data Source &amp; Checked</dt>
                <dd className="mt-1 text-xs font-semibold text-navy">{norm.dataSource} · {norm.lastVerified}</dd>
              </div>
              {norm.aicteId && (
                <div>
                  <dt className="text-xs text-slate">AICTE Reference ID</dt>
                  <dd className="mt-1 font-mono text-sm font-semibold text-navy">{norm.aicteId}</dd>
                </div>
              )}
              <div>
                <dt className="text-xs text-slate">Official Website</dt>
                <dd className="mt-1 text-sm text-slate">Not published in AICTE mirror</dd>
              </div>
              <div>
                <dt className="text-xs text-slate">Tuition Schedule</dt>
                <dd className="mt-1 text-sm text-slate">Confirm directly on university portal</dd>
              </div>
            </dl>

            <section aria-labelledby="norm-progs">
              <h2 id="norm-progs" className="text-2xl font-bold text-navy">
                Listed Technical Programmes ({norm.programmes.length})
              </h2>
              {norm.programmes.length > 0 ? (
                <div className="mt-5 overflow-x-auto rounded-xl border border-line">
                  <table className="w-full min-w-[540px] text-left text-[14.5px]">
                    <thead className="bg-mist text-xs font-semibold uppercase tracking-wider text-slate">
                      <tr>
                        <th className="px-4 py-3">Course</th>
                        <th className="px-4 py-3">Level</th>
                        <th className="px-4 py-3">Mode</th>
                        <th className="px-4 py-3">Approved Intake</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-line">
                      {norm.programmes.map((p) => (
                        <tr key={p.id}>
                          <td className="px-4 py-3 font-semibold text-navy">{p.name}</td>
                          <td className="px-4 py-3">{p.level}</td>
                          <td className="px-4 py-3">{p.mode}</td>
                          <td className="px-4 py-3 tabular-nums text-slate">{p.intake ?? "Not specified"}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="mt-3 text-sm text-slate">Programme list confirmed directly via university notifications.</p>
              )}
            </section>

            {affiliated.total > 0 && (
              <section aria-labelledby="aff-colleges">
                <h2 id="aff-colleges" className="text-2xl font-bold text-navy">
                  Affiliated Colleges Indexed ({affiliated.total})
                </h2>
                <ul className="mt-4 divide-y divide-line border-y border-line">
                  {affiliated.items.map((col) => (
                    <li key={col.id}>
                      <Link href={`/colleges/${col.slug}`} className="flex items-center justify-between gap-4 py-3.5 hover:text-emerald-deep">
                        <span>
                          <span className="block text-[15px] font-semibold text-navy">{col.name}</span>
                          <span className="text-xs text-slate">{col.district}, {col.state} · {col.programmes.length} listed programmes</span>
                        </span>
                        <ArrowRight size={15} className="shrink-0 text-slate" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          <aside className="lg:col-span-4">
            <div className="rounded-2xl border border-line p-6 lg:sticky lg:top-24">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald">
                <Database size={14} aria-hidden="true" /> Directory Record
              </div>
              <h2 className="mt-2 text-lg font-bold text-navy">Need Admission Clarity?</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-slate">
                An advisor can help confirm entrance exams, seat counselling dates and official fee notices for {norm.name}.
              </p>
              <div className="mt-5 space-y-2.5">
                <WhatsAppEnquiryButton
                  kind="university"
                  universityName={norm.name}
                  country="India"
                  state={norm.state}
                  courseName={norm.programmes[0]?.name}
                  location="university_sidebar"
                  className="btn w-full bg-[#128C7E] text-white hover:bg-[#0f766a]"
                >
                  Enquire on WhatsApp
                </WhatsAppEnquiryButton>
                <EnquiryButton className="btn btn-primary w-full" note={`Guidance for ${norm.name}`}>
                  Request Counselling
                </EnquiryButton>
              </div>
            </div>
          </aside>
        </div>
      </>
    );
  }

  // Curated verified/demo university profile path
  if (!u) notFound();
  const progs = courses.filter((c) => c.universities.includes(u.slug));
  const ugProgs = progs.filter((c) => c.level === "Undergraduate");
  const pgProgs = progs.filter((c) => c.level === "Postgraduate" || c.level === "Executive programme");
  const onlineProgs = progs.filter((c) => c.modes.includes("Online"));
  const relatedProgs = courses
    .filter((c) => !c.universities.includes(u.slug) && c.modes.some((m) => u.modes.includes(m)))
    .slice(0, 2);
  const affiliated = getAffiliatedColleges(u.name.replace(/\([^)]*\)/g, "").trim(), 8);
  const uniFaqs =
    u.faqs && u.faqs.length > 0
      ? [...u.faqs.map((f) => ({ ...f, topic: u.name })), ...faqByTopics(["University selection", "Admission assistance"]).slice(0, 2)]
      : faqByTopics(["University selection", "Admission assistance", "Eligibility", "Online and distance education"]).slice(0, 4);

  const heroImage =
    u.modes.includes("Online") && u.modes.length === 1
      ? { src: "/images/professionals-study.jpg", alt: `Illustrative flexible online learning setting for ${u.name}` }
      : { src: "/images/study-india.jpg", alt: `Illustrative Indian campus setting for ${u.city}, ${u.state}` };

  const stateSlug = u.state.toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

  const schemas = [
    universityJsonLd(u),
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Universities", path: "/universities" },
      { name: u.state, path: `/universities?state=${encodeURIComponent(u.state)}` },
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
        <div className="wrap grid items-center gap-8 py-10 md:py-14 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-sm text-slate">
              <Link href="/" className="hover:text-navy">Home</Link>
              <ChevronRight size={14} aria-hidden="true" />
              <Link href="/universities" className="hover:text-navy">Universities</Link>
              <ChevronRight size={14} aria-hidden="true" />
              <Link href={`/universities?state=${encodeURIComponent(u.state)}`} className="hover:text-navy">
                {u.state}
              </Link>
              <ChevronRight size={14} aria-hidden="true" />
              <span>{u.city}</span>
            </nav>
            <PartnerBadge u={u} />
            <div className="mt-4 flex items-center gap-4">
              <UniversityMonogram u={u} />
              <h1 className="max-w-[24ch] text-[30px] font-bold leading-[1.1] md:text-[44px]">{u.name}</h1>
            </div>
            <p className="mt-4 flex items-center gap-1.5 text-[16px] text-slate">
              <MapPin size={16} aria-hidden="true" /> {u.city}, {u.state}, India <span className="mx-2">|</span> {u.type}
            </p>
            <p className="mt-4 max-w-[62ch] text-[16.5px] leading-relaxed text-ink/85">{u.overview}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <WhatsAppEnquiryButton
                kind="university"
                universityName={u.name}
                country="India"
                state={u.state}
                courseName={progs[0]?.title}
                location="university_hero"
                className="btn bg-[#128C7E] text-white hover:bg-[#0f766a]"
              >
                Enquire on WhatsApp
              </WhatsAppEnquiryButton>
              <EnquiryButton className="btn btn-primary" note={`Admission guidance for ${u.name}`}>
                Get Free Guidance
              </EnquiryButton>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="overflow-hidden rounded-2xl border border-line bg-white p-2 shadow-xs">
              <div className="relative aspect-[3/2] overflow-hidden rounded-xl bg-mist">
                <Image
                  src={heroImage.src}
                  alt={heroImage.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 380px"
                  className="object-cover"
                />
              </div>
              <p className="px-2 pb-1 pt-2 text-[11px] text-slate">
                Illustrative campus imagery (India). Verified institution photos publish upon onboarding.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap grid gap-12 py-12 lg:grid-cols-12 lg:gap-16 lg:py-16">
        <div className="space-y-12 lg:col-span-8">
          <section aria-labelledby="ov">
            <h2 id="ov" className="text-2xl font-bold">About {u.name}</h2>
            <p className="mt-4 max-w-[62ch] text-[16.5px] leading-[1.7] text-ink/90">{u.overview}</p>
            <dl className="mt-6 grid grid-cols-1 gap-3 border-y border-line py-5 sm:grid-cols-2 md:grid-cols-4">
              <div>
                <dt className="text-xs font-medium text-slate">Location</dt>
                <dd className="mt-1 text-sm font-semibold text-navy">{u.city}, {u.state}, India</dd>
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
                      {u.websiteUrl.replace(/^https?:\/\//, "")} <ExternalLink size={13} aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="font-normal text-slate">Official link pending verification</span>
                  )}
                  {u.admissionsUrl && (
                    <a
                      href={u.admissionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 text-xs text-navy hover:underline"
                    >
                      Official admissions portal <ExternalLink size={12} aria-hidden="true" />
                    </a>
                  )}
                </dd>
              </div>
            </dl>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-sm font-medium text-slate">Study modes:</span>
              {u.modes.map((m) => <Pill key={m}>{m}</Pill>)}
              <Link href={`/universities-in-india/${stateSlug}`} className="ml-auto text-xs font-semibold text-emerald-deep hover:underline">
                Explore more in {u.state} →
              </Link>
            </div>
          </section>

          <section aria-labelledby="acc">
            <h2 id="acc" className="text-2xl font-bold">Approvals &amp; recognition</h2>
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
                  <span className="text-sm font-medium text-navy">Regulatory approvals, NAAC grades and rankings</span>
                </div>
                <p className="mt-2.5 max-w-[62ch] text-[15px] leading-relaxed text-ink/85">
                  We publish recognition, NAAC, UGC-DEB or statutory claims only once verified and date-stamped for the current admission cycle.
                </p>
              </div>
            )}
          </section>

          <section aria-labelledby="courses">
            <h2 id="courses" className="text-2xl font-bold">Curated Programme Guides</h2>
            {progs.length > 0 ? (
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
            ) : (
              <p className="mt-3 text-[15.5px] text-slate">Programme listings are verified against official university prospectus notifications on enquiry.</p>
            )}

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-line bg-white p-5">
                <h3 className="text-base font-bold text-navy">Undergraduate programmes</h3>
                {ugProgs.length > 0 ? (
                  <ul className="mt-3 space-y-2 text-sm">
                    {ugProgs.map((c) => (
                      <li key={c.slug}>
                        <Link href={`/courses/${c.slug}`} className="font-medium text-emerald-deep hover:underline">
                          {c.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-sm text-slate">Confirm undergraduate prospectus offerings on official portal.</p>
                )}
              </div>
              <div className="rounded-xl border border-line bg-white p-5">
                <h3 className="text-base font-bold text-navy">Postgraduate &amp; Executive</h3>
                {pgProgs.length > 0 ? (
                  <ul className="mt-3 space-y-2 text-sm">
                    {pgProgs.map((c) => (
                      <li key={c.slug}>
                        <Link href={`/courses/${c.slug}`} className="font-medium text-emerald-deep hover:underline">
                          {c.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-sm text-slate">Confirm postgraduate prospectus offerings on official portal.</p>
                )}
              </div>
            </div>

            {onlineProgs.length > 0 && (
              <div className="mt-4 rounded-xl border border-line bg-emerald-tint/50 p-5">
                <h3 className="text-base font-bold text-navy">Online programmes available</h3>
                <ul className="mt-2 flex flex-wrap gap-3 text-sm">
                  {onlineProgs.map((c) => (
                    <li key={c.slug}>
                      <Link href={`/courses/${c.slug}`} className="font-semibold text-emerald-deep hover:underline">
                        {c.title} →
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          {affiliated.total > 0 && (
            <section aria-labelledby="affiliated-colleges">
              <h2 id="affiliated-colleges" className="text-2xl font-bold">
                Affiliated Colleges Indexed ({affiliated.total})
              </h2>
              <p className="mt-2 text-sm text-slate">
                Sample colleges listing {u.name} as parent university in AICTE technical records:
              </p>
              <ul className="mt-4 divide-y divide-line border-y border-line">
                {affiliated.items.map((col) => (
                  <li key={col.id}>
                    <Link href={`/colleges/${col.slug}`} className="flex items-center justify-between gap-4 py-3.5 hover:text-emerald-deep">
                      <span>
                        <span className="block text-[15px] font-semibold text-navy">{col.name}</span>
                        <span className="text-xs text-slate">{col.district}, {col.state}</span>
                      </span>
                      <ArrowRight size={15} className="shrink-0 text-slate" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {relatedProgs.length > 0 && (
            <section aria-labelledby="related-courses">
              <h2 id="related-courses" className="text-2xl font-bold">Related Courses by Study Mode</h2>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                {relatedProgs.map((c) => <CourseCard key={c.slug} c={c} />)}
              </div>
            </section>
          )}

          <section aria-labelledby="uni-faq">
            <h2 id="uni-faq" className="text-2xl font-bold">Frequently Asked Questions</h2>
            <div className="mt-5">
              <Faq items={uniFaqs} defaultOpen={null} />
            </div>
          </section>

          <DemoNotice />
        </div>

        <aside className="lg:col-span-4">
          <div className="space-y-4 lg:sticky lg:top-24">
            <div className="rounded-2xl border border-line bg-white p-6">
              <h2 className="text-lg font-bold text-navy">Admission Guidance</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-slate">{u.applicationNote}</p>
              <div className="mt-5 space-y-2.5">
                <WhatsAppEnquiryButton
                  kind="university"
                  universityName={u.name}
                  country="India"
                  state={u.state}
                  courseName={progs[0]?.title}
                  location="university_sidebar"
                  className="btn w-full bg-[#128C7E] text-white hover:bg-[#0f766a]"
                >
                  Enquire on WhatsApp
                </WhatsAppEnquiryButton>
                <EnquiryButton className="btn btn-primary w-full" note={`Enquiry regarding ${u.name}`}>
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
