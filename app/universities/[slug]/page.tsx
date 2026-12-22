import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ChevronRight, ExternalLink, MapPin, ShieldCheck } from "lucide-react";
import { universities, getUniversity } from "@/lib/data/universities";
import { courses } from "@/lib/data/courses";
import { formatDuration } from "@/lib/data/categories";
import { faqByTopics } from "@/lib/data/content";
import { breadcrumbJsonLd, faqPageJsonLd, universityJsonLd } from "@/lib/seo";
import { CourseCard, DemoNotice, PartnerBadge, Pill, UniversityMonogram } from "@/components/ui";
import Faq from "@/components/ui/Faq";
import PageViewTracker from "@/components/privacy/PageViewTracker";
import CompareToggleButton from "@/components/directory/CompareToggleButton";
import EnquiryButton from "@/components/forms/EnquiryButton";
import WhatsAppEnquiryButton from "@/components/forms/WhatsAppEnquiryButton";

export const dynamicParams = false;
export const generateStaticParams = () => universities.map((u) => ({ slug: u.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const u = getUniversity(slug);
  if (!u) return {};
  return {
    title: `${u.name}, ${u.city}, ${u.country}`,
    description: u.overview,
    alternates: { canonical: `/universities/${u.slug}` },
  };
}

export default async function UniversityPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const u = getUniversity(slug);
  if (!u) notFound();
  const progs = courses.filter((c) => c.universities.includes(u.slug));
  const ugProgs = progs.filter((c) => c.level === "Undergraduate");
  const pgProgs = progs.filter((c) => c.level === "Postgraduate" || c.level === "Executive programme");
  const onlineProgs = progs.filter((c) => c.modes.includes("Online"));
  const relatedProgs = courses
    .filter((c) => !c.universities.includes(u.slug) && c.modes.some((m) => u.modes.includes(m)))
    .slice(0, 2);
  const featured = u.faqs && u.faqs.length > 0 ? [...u.faqs.map((f) => ({ ...f, topic: u.name })), ...faqByTopics(["University selection", "Admission assistance"]).slice(0, 2)] : faqByTopics(["University selection", "Admission assistance", "Eligibility", "Online and distance education"]).slice(0, 4);
  const uniFaqs = featured;

  const heroImage =
    u.country !== "India"
      ? { src: "/images/study-abroad.jpg", alt: `Illustrative international campus setting for ${u.country} education discovery` }
      : u.modes.includes("Online") && u.modes.length === 1
        ? { src: "/images/professionals-study.jpg", alt: `Illustrative flexible online learning setting for ${u.name}` }
        : { src: "/images/study-india.jpg", alt: `Illustrative campus courtyard setting for ${u.city}, ${u.country}` };

  const schemas = [
    universityJsonLd(u),
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Universities", path: "/universities" },
      { name: u.country, path: `/universities?country=${encodeURIComponent(u.country)}` },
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
              <Link href={`/universities?country=${encodeURIComponent(u.country)}`} className="hover:text-navy">
                {u.country}
              </Link>
              <ChevronRight size={14} aria-hidden="true" />
              <span>{u.state}</span>
            </nav>
            <PartnerBadge u={u} />
            <div className="mt-4 flex items-center gap-4">
              <UniversityMonogram u={u} />
              <h1 className="max-w-[24ch] text-[30px] font-bold leading-[1.1] md:text-[44px]">{u.name}</h1>
            </div>
            <p className="mt-4 flex items-center gap-1.5 text-[16px] text-slate">
              <MapPin size={16} aria-hidden="true" /> {u.city}, {u.state}, {u.country} <span className="mx-2">|</span> {u.type}
            </p>
            <p className="mt-4 max-w-[62ch] text-[16.5px] leading-relaxed text-ink/85">{u.overview}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <WhatsAppEnquiryButton
                kind="university"
                universityName={u.name}
                country={u.country}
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
                Illustrative campus imagery ({u.country}). Verified institution photos publish upon onboarding.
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
                <dd className="mt-1 text-sm font-semibold text-navy">{u.city}, {u.state}, {u.country}</dd>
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
                  We publish recognition, NAAC, UGC-DEB or statutory claims only once verified and date-stamped for the current admission cycle. Ask an advisor to verify approval status before applying.
                </p>
              </div>
            )}
          </section>

          <section aria-labelledby="courses">
            <h2 id="courses" className="text-2xl font-bold">Available programmes</h2>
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
              <p className="mt-3 text-[15.5px] text-slate">Programme listings for this institution are confirmed on enquiry.</p>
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
                  <p className="mt-2 text-sm text-slate">No undergraduate tracks currently listed in this profile.</p>
                )}
              </div>

              <div className="rounded-xl border border-line bg-white p-5">
                <h3 className="text-base font-bold text-navy">Postgraduate &amp; executive programmes</h3>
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
                  <p className="mt-2 text-sm text-slate">No postgraduate tracks currently listed in this profile.</p>
                )}
              </div>
            </div>

            {onlineProgs.length > 0 && (
              <div className="mt-4 rounded-xl border border-line bg-mist/60 p-5">
                <h3 className="text-base font-bold text-navy">Online &amp; flexible programmes</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {onlineProgs.map((c) => (
                    <li key={c.slug}>
                      <Link
                        href={`/courses/${c.slug}`}
                        className="inline-flex rounded-lg border border-line bg-white px-3 py-1.5 text-sm font-medium text-navy hover:border-emerald"
                      >
                        {c.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          <section aria-labelledby="elig">
            <h2 id="elig" className="text-2xl font-bold">Admission requirements</h2>
            <p className="mt-4 max-w-[62ch] text-[16px] leading-[1.7] text-ink/90">{u.applicationNote}</p>
            <p className="mt-3 max-w-[62ch] text-[15.5px] leading-relaxed text-slate">
              Minimum marks, entrance tests and interview criteria are set directly by {u.name} for each intake. An advisor confirms current cycle criteria before you apply.
            </p>
          </section>

          <section aria-labelledby="fees">
            <h2 id="fees" className="text-2xl font-bold">Tuition information</h2>
            <p className="mt-4 max-w-[62ch] text-[16px] leading-[1.7]">
              {u.tuitionSummary
                ? `${u.tuitionSummary}${u.verifiedOn ? ` (Verified ${u.verifiedOn})` : ""}`
                : u.verifiedOn
                  ? `Fee figures were last verified on ${u.verifiedOn}.`
                  : "Verified tuition information is not published for this listing yet. Contact an advisor on WhatsApp for official fee structures once available."}
            </p>
          </section>

          <section aria-labelledby="partner">
            <h2 id="partner" className="text-2xl font-bold">Partnership status</h2>
            <p className="mt-4 max-w-[62ch] text-[16px] leading-[1.7]">
              {u.partner && !u.demo
                ? `Yuktaro has a confirmed written partnership with ${u.name}. We may receive an institutional enrolment fee for supported admissions while advising strictly on suitability.`
                : `This profile is a ${u.demo ? "sample development placeholder" : "non-partner information listing"}. Yuktaro does not claim an active institutional agreement where none exists.`}
            </p>
          </section>

          {relatedProgs.length > 0 && (
            <section aria-labelledby="related-courses">
              <h2 id="related-courses" className="text-2xl font-bold">Related courses in similar formats</h2>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                {relatedProgs.map((c) => (
                  <CourseCard key={c.slug} c={c} />
                ))}
              </div>
            </section>
          )}

          <section aria-labelledby="uni-faq">
            <h2 id="uni-faq" className="text-2xl font-bold">Frequently asked questions</h2>
            <div className="mt-5">
              <Faq items={uniFaqs} defaultOpen={null} />
            </div>
          </section>

          <DemoNotice />
        </div>

        <aside className="lg:col-span-4">
          <div className="space-y-4 lg:sticky lg:top-24">
            <div className="rounded-2xl border border-line bg-white p-6 shadow-xs">
              <h2 className="text-lg font-bold text-navy">Admission guidance for {u.name}</h2>
              <p className="mt-2 text-[14.5px] leading-relaxed text-slate">
                Request official eligibility steps, intake timelines and application support.
              </p>
              <div className="mt-5 space-y-2.5">
                <WhatsAppEnquiryButton
                  kind="university"
                  universityName={u.name}
                  country={u.country}
                  courseName={progs[0]?.title}
                  location="university_sidebar"
                  className="btn w-full bg-[#128C7E] text-white hover:bg-[#0f766a]"
                >
                  Enquire on WhatsApp
                </WhatsAppEnquiryButton>
                <EnquiryButton className="btn btn-primary w-full" note={`Admission guidance for ${u.name}`}>
                  Request Guidance Call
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
