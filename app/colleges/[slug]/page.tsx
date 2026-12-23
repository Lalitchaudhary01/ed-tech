import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ChevronRight, ExternalLink, MapPin, ShieldCheck } from "lucide-react";
import { getNormalizedInstitutionBySlug, queryInstitutions } from "@/lib/services/institutions-store";
import { breadcrumbJsonLd } from "@/lib/seo";
import { VerificationBadge } from "@/components/directory/InstitutionCard";
import WhatsAppEnquiryButton from "@/components/forms/WhatsAppEnquiryButton";
import EnquiryButton from "@/components/forms/EnquiryButton";
import { site } from "@/lib/site";

export const dynamicParams = true;
export const revalidate = 86400;

export async function generateStaticParams() {
  const top = queryInstitutions({ kind: "college", limit: 30, sort: "programmes" });
  return top.items.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const col = getNormalizedInstitutionBySlug(slug);
  if (!col || col.entityKind !== "college") return {};
  return {
    title: `${col.name}, ${col.district}, ${col.state}`,
    description: `${col.name} (${col.category}) in ${col.district}, ${col.state}, India — view approved programmes, affiliating university details and admission guidance.`,
    alternates: { canonical: `/colleges/${col.slug}` },
  };
}

export default async function CollegeDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const col = getNormalizedInstitutionBySlug(slug);
  if (!col || col.entityKind !== "college") notFound();

  const schema = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Colleges", path: "/colleges" },
    { name: col.state, path: `/universities-in-india/${col.stateSlug}` },
    { name: col.name, path: `/colleges/${col.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <section className="border-b border-line bg-mist">
        <div className="wrap py-10 md:py-14">
          <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-sm text-slate">
            <Link href="/" className="hover:text-navy">Home</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <Link href="/colleges" className="hover:text-navy">Colleges</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <Link href={`/colleges?state=${encodeURIComponent(col.state)}`} className="hover:text-navy">{col.state}</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span>{col.district}</span>
          </nav>

          <VerificationBadge item={col} />
          <h1 className="mt-4 max-w-[26ch] text-[30px] font-bold leading-[1.1] text-navy md:text-[42px]">
            {col.name}
          </h1>
          <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[16px] text-slate">
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={16} aria-hidden="true" /> {col.district}, {col.state}, India
            </span>
            <span>|</span>
            <span>{col.category}</span>
            {col.parentUniversity && (
              <>
                <span>|</span>
                <span>
                  Affiliated to{" "}
                  {col.parentUniversitySlug ? (
                    <Link href={`/universities/${col.parentUniversitySlug}`} className="font-semibold text-navy hover:underline">
                      {col.parentUniversity}
                    </Link>
                  ) : (
                    <strong className="text-navy">{col.parentUniversity}</strong>
                  )}
                </span>
              </>
            )}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <WhatsAppEnquiryButton
              kind="university"
              universityName={col.name}
              country="India"
              state={col.state}
              courseName={col.programmes[0]?.name}
              location="college_detail_hero"
              className="btn bg-[#128C7E] text-white hover:bg-[#0f766a]"
            >
              Enquire on WhatsApp
            </WhatsAppEnquiryButton>
            <EnquiryButton className="btn btn-primary" note={`Admission guidance for ${col.name} (${col.state})`}>
              Get Free Guidance
            </EnquiryButton>
          </div>
        </div>
      </section>

      <div className="wrap grid gap-12 py-12 lg:grid-cols-12 lg:gap-16 lg:py-16">
        <div className="space-y-12 lg:col-span-8">
          <section aria-labelledby="col-overview">
            <h2 id="col-overview" className="text-2xl font-bold text-navy">Institution overview</h2>
            <p className="mt-3 text-[16px] leading-relaxed text-ink/90">{col.overview}</p>

            <dl className="mt-6 grid gap-4 border-y border-line py-5 sm:grid-cols-2 md:grid-cols-3">
              <div>
                <dt className="text-xs font-medium text-slate">Institution type</dt>
                <dd className="mt-1 text-sm font-semibold text-navy">{col.institutionType}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate">Location</dt>
                <dd className="mt-1 text-sm font-semibold text-navy">
                  {col.district}, {col.state}{col.pinCode ? ` - ${col.pinCode}` : ""}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate">Parent University</dt>
                <dd className="mt-1 text-sm font-semibold text-navy">
                  {col.parentUniversity || "Independent / Not listed in source"}
                </dd>
              </div>
              {col.aicteId && (
                <div>
                  <dt className="text-xs font-medium text-slate">AICTE Reference ID</dt>
                  <dd className="mt-1 font-mono text-sm font-semibold text-navy">{col.aicteId}</dd>
                </div>
              )}
              <div>
                <dt className="text-xs font-medium text-slate">Official Website</dt>
                <dd className="mt-1 text-sm font-semibold text-navy">
                  {col.websiteUrl ? (
                    <a href={col.websiteUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-emerald-deep hover:underline">
                      {col.websiteUrl.replace(/^https?:\/\//, "")} <ExternalLink size={12} aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="font-normal text-slate">Not published in AICTE mirror</span>
                  )}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate">Data Source &amp; Verified</dt>
                <dd className="mt-1 text-xs font-medium text-ink">
                  {col.dataSource} · {col.lastVerified}
                </dd>
              </div>
            </dl>
            {col.address && (
              <p className="mt-4 text-sm text-slate">
                <strong className="text-navy">Address:</strong> {col.address}
              </p>
            )}
          </section>

          <section aria-labelledby="col-approval">
            <h2 id="col-approval" className="text-2xl font-bold text-navy">Recognition &amp; approval status</h2>
            <div className="mt-4 rounded-xl border border-line bg-mist/60 p-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-navy">
                <ShieldCheck size={17} className="text-emerald-deep" aria-hidden="true" />
                {col.recognitionStatus}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate">
                {site.name} is not an affiliated partner of this institution unless marked Official Partner. Always verify fee schedules, hostel costs and current admission cutoffs on the college&apos;s official admission portal or affiliating university counselling notice.
              </p>
            </div>
          </section>

          <section aria-labelledby="col-programmes">
            <h2 id="col-programmes" className="text-2xl font-bold text-navy">
              Listed Programmes ({col.programmes.length})
            </h2>
            {col.programmes.length > 0 ? (
              <div className="mt-5 overflow-x-auto rounded-xl border border-line">
                <table className="w-full min-w-[560px] text-left text-[14.5px]">
                  <caption className="sr-only">Courses listed for {col.name}</caption>
                  <thead className="bg-mist text-xs font-semibold uppercase tracking-wider text-slate">
                    <tr>
                      <th className="px-4 py-3">Course / Specialisation</th>
                      <th className="px-4 py-3">Category</th>
                      <th className="px-4 py-3">Level</th>
                      <th className="px-4 py-3">Mode</th>
                      <th className="px-4 py-3">Approved Intake</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {col.programmes.map((p) => (
                      <tr key={p.id}>
                        <td className="px-4 py-3 font-semibold text-navy">{p.name}</td>
                        <td className="px-4 py-3 text-ink/85">{p.category}</td>
                        <td className="px-4 py-3 text-ink/85">{p.level}</td>
                        <td className="px-4 py-3 text-ink/85">{p.mode}</td>
                        <td className="px-4 py-3 tabular-nums text-slate">{p.intake ?? "Not specified"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="mt-3 text-sm text-slate">
                Course and branch details were not listed in the current data source. Confirm available streams on WhatsApp or with the college directly.
              </p>
            )}
          </section>
        </div>

        <aside className="lg:col-span-4">
          <div className="space-y-4 lg:sticky lg:top-24">
            <div className="rounded-2xl border border-line bg-white p-6">
              <h2 className="text-lg font-bold text-navy">Admission &amp; Eligibility Check</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-slate">
                Ask an advisor to verify entrance routes (JEE, CET, CAT, CUET), fee breakup and state counselling eligibility for {col.name}.
              </p>
              <div className="mt-5 space-y-2.5">
                <WhatsAppEnquiryButton
                  kind="university"
                  universityName={col.name}
                  country="India"
                  state={col.state}
                  courseName={col.programmes[0]?.name}
                  location="college_sidebar"
                  className="btn w-full bg-[#128C7E] text-white hover:bg-[#0f766a]"
                >
                  Enquire on WhatsApp
                </WhatsAppEnquiryButton>
                <EnquiryButton className="btn btn-primary w-full" note={`College guidance: ${col.name}`}>
                  Request Callback
                </EnquiryButton>
              </div>
              <Link href={`/colleges?state=${encodeURIComponent(col.state)}`} className="mt-4 block text-center text-xs font-semibold text-emerald-deep hover:underline">
                Browse more colleges in {col.state} →
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
