import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ChevronRight, MapPin } from "lucide-react";
import { universities, getUniversity } from "@/lib/data/universities";
import { courses } from "@/lib/data/courses";
import { formatDuration } from "@/lib/data/categories";
import { DemoNotice, PartnerBadge } from "@/components/ui";
import EnquiryButton from "@/components/EnquiryButton";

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

  return (
    <>
      <section className="border-b border-line bg-mist">
        <div className="wrap py-10 md:py-14">
          <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-1.5 text-sm text-slate">
            <Link href="/universities" className="hover:text-navy">Universities</Link><ChevronRight size={14} aria-hidden />
            <span>{u.state}</span>
          </nav>
          <PartnerBadge u={u} />
          <h1 className="mt-4 max-w-[24ch] text-[32px] font-semibold leading-[1.1] md:text-[46px]">{u.name}</h1>
          <p className="mt-4 flex items-center gap-1.5 text-[16px] text-slate"><MapPin size={16} aria-hidden /> {u.city}, {u.state} <span className="mx-2">|</span> {u.type}</p>
        </div>
      </section>

      <div className="wrap grid gap-12 py-12 lg:grid-cols-12 lg:gap-16 lg:py-16">
        <div className="space-y-14 lg:col-span-8">
          <section aria-labelledby="ov">
            <h2 id="ov" className="text-2xl font-semibold">Overview</h2>
            <p className="mt-4 max-w-[62ch] text-[17px] leading-[1.7]">{u.overview}</p>
            <p className="mt-3 text-sm text-slate">Study mode: {u.modes.join(", ")}.</p>
          </section>

          <section aria-labelledby="courses">
            <h2 id="courses" className="text-2xl font-semibold">Available courses</h2>
            <div className="mt-5 overflow-x-auto rounded-xl border border-line">
              <table className="w-full min-w-[560px] text-left text-[15px]">
                <caption className="sr-only">Courses at {u.name}</caption>
                <thead className="bg-mist text-sm text-slate">
                  <tr><th className="px-4 py-3 font-medium">Course</th><th className="px-4 py-3 font-medium">Level</th><th className="px-4 py-3 font-medium">Duration</th><th className="px-4 py-3 font-medium">Mode</th><th className="px-4 py-3 font-medium">Fee</th></tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {progs.map((c) => (
                    <tr key={c.slug}>
                      <td className="px-4 py-3.5"><Link href={`/courses/${c.slug}`} className="font-semibold text-navy hover:text-emerald-deep">{c.title}</Link></td>
                      <td className="px-4 py-3.5">{c.level}</td>
                      <td className="px-4 py-3.5">{formatDuration(c.months)}</td>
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
            <p className="mt-4 max-w-[62ch] text-[16px] leading-[1.7]">Eligibility is set by the institution for each programme. Typical requirements are shown on every course page. A counsellor will confirm the current criteria before you apply.</p>
          </section>

          <section aria-labelledby="fees">
            <h2 id="fees" className="text-2xl font-semibold">Fee information</h2>
            <p className="mt-4 max-w-[62ch] text-[16px] leading-[1.7]">
              {u.verifiedOn ? `Fees were last verified on ${u.verifiedOn}.` : "Fee information has not been verified for this institution yet, so we do not display figures. A counsellor can share current details."}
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
          <DemoNotice />
        </div>

        <aside className="lg:col-span-4">
          <div className="space-y-4 lg:sticky lg:top-24">
            <div className="rounded-2xl border border-line p-6">
              <h2 className="text-lg font-semibold">Enquire about {u.name}</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-slate">Ask about eligibility, fees and the application process.</p>
              <EnquiryButton className="btn btn-primary mt-5 w-full" note={`Interested in ${u.name}`}>Request Counselling</EnquiryButton>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
