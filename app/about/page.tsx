import Link from "next/link";
import type { Metadata } from "next";
import { Mail, Phone } from "lucide-react";
import { PageHero, SectionHead } from "@/components/ui";
import WhatsAppLink from "@/components/privacy/WhatsAppLink";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Yuktaro's mission, vision and commitment to transparent Indian university discovery, college comparison and honest admission guidance.",
  alternates: { canonical: "/about" },
};

const COMMITMENTS = [
  ["Suitability first", "We recommend programmes matched to eligibility, career goals and budget. Where we hold an institutional partnership, we disclose it openly."],
  ["Verified facts only", "We display eligibility, duration and learning modes clearly, and publish fees, accreditations or rankings only once verified and date-stamped."],
  ["No false promises", "We never guarantee university or college admission, job placements or salary increases."],
  ["Consent & privacy respected", "Every enquiry collects explicit contact consent, tracks only essential details and respects your privacy preferences."],
] as const;

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Yuktaro"
        title="Transparent university discovery and guidance you can verify."
        intro={`${site.name} (${site.tagline}) helps students and working professionals explore courses, compare Indian universities and colleges, and navigate admissions with clarity.`}
      />

      <section className="wrap grid gap-6 pt-16 md:grid-cols-2">
        <article className="rounded-2xl border border-line bg-white p-7 md:p-9">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-emerald">Our Mission</p>
          <h2 className="mt-2 text-2xl font-bold text-navy">Replace guesswork with clear comparisons</h2>
          <p className="mt-3 text-[16px] leading-relaxed text-slate">
            Choosing an Indian degree, college or university is one of the largest educational and financial commitments a family makes. Our mission is to bring verified facts, eligibility clarity and personalised admission support into one straightforward platform.
          </p>
        </article>
        <article className="rounded-2xl border border-line bg-mist/70 p-7 md:p-9">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-emerald">Our Vision</p>
          <h2 className="mt-2 text-2xl font-bold text-navy">India&apos;s trusted education discovery platform</h2>
          <p className="mt-3 text-[16px] leading-relaxed text-slate">
            To build a long-term education discovery platform where learners make informed decisions on suitability, and universities meet applicants who genuinely belong in their programmes.
          </p>
        </article>
      </section>

      <section className="wrap pt-16 md:pt-22">
        <SectionHead eyebrow="Standards" title="How Yuktaro operates" />
        <div className="grid gap-5 md:grid-cols-2">
          {COMMITMENTS.map(([t, d]) => (
            <div key={t} className="rounded-2xl border border-line bg-white p-7">
              <h3 className="text-[19px] font-bold text-navy">{t}</h3>
              <p className="mt-2 text-[15.5px] leading-relaxed text-slate">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap pt-16 md:pt-22">
        <SectionHead
          eyebrow="Team"
          title="Advisory team & leadership"
          intro="Verified team bios, advisor credentials and leadership profiles will be published here once finalised."
        />
        <div className="rounded-2xl border border-dashed border-slate/40 bg-mist/40 p-7 text-[15px] text-slate">
          Verified advisor profiles pending publication — Yuktaro does not display unverified or fictional counsellor profiles.
        </div>
      </section>

      <section className="wrap pt-16 md:pt-22">
        <div className="flex flex-col gap-6 rounded-3xl bg-navy p-8 text-white md:flex-row md:items-center md:justify-between md:p-11">
          <div>
            <h2 className="text-[26px] font-bold !text-white md:text-[32px]">Connect with {site.name}</h2>
            <div className="mt-3 flex flex-wrap gap-5 text-sm text-white/80">
              <a href={`tel:${site.phoneHref}`} className="inline-flex items-center gap-1.5 hover:text-gold">
                <Phone size={15} aria-hidden="true" /> {site.phone}
              </a>
              <a href={`mailto:${site.email}`} className="inline-flex items-center gap-1.5 hover:text-gold">
                <Mail size={15} aria-hidden="true" /> {site.email}
              </a>
              <WhatsAppLink location="about_page" className="inline-flex items-center gap-1.5 font-semibold text-gold hover:underline">
                WhatsApp Advisor
              </WhatsAppLink>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="btn btn-gold">Contact Us</Link>
            <Link href="/partner-with-us" className="btn btn-outlineDark">Partner With Us</Link>
          </div>
        </div>
      </section>
    </>
  );
}
