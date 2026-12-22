import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { CheckCircle2, Laptop } from "lucide-react";
import EnquiryButton from "@/components/forms/EnquiryButton";
import WhatsAppEnquiryButton from "@/components/forms/WhatsAppEnquiryButton";
import Faq from "@/components/ui/Faq";
import { CourseCard, SectionHead, UniversityCard } from "@/components/ui";
import { courses } from "@/lib/data/courses";
import { universities } from "@/lib/data/universities";
import { faqByTopics } from "@/lib/data/content";
import { breadcrumbJsonLd, faqPageJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Online Degrees & Distance Education Universities in India",
  description:
    "Compare Online MBA, Online MCA, BBA, BCA and distance education universities in India with UGC-DEB verification awareness and advisor guidance.",
  alternates: { canonical: "/online-degrees" },
};

const ONLINE_COURSES = courses.filter((c) => c.modes.includes("Online") || c.modes.includes("Distance")).slice(0, 6);
const ONLINE_UNIS = universities.filter(
  (u) => !u.demo && (u.modes.includes("Online") || u.modes.includes("Distance")),
);

export default function OnlineDegreesPage() {
  const onlineFaqs = faqByTopics(["Online and distance education", "Working professional programmes", "Eligibility", "Guarantees"]);
  const schemas = [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Online Degrees", path: "/online-degrees" },
    ]),
    faqPageJsonLd(onlineFaqs),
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
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-gold">
              <Laptop size={14} aria-hidden="true" />
              Online &amp; Distance Education
            </p>
            <h1 className="mt-3 max-w-[19ch] text-[34px] font-bold leading-[1.08] !text-white md:text-[50px]">
              Online degrees &amp; distance education in India, clearly verified.
            </h1>
            <p className="mt-5 max-w-[58ch] text-[17.5px] leading-relaxed text-white/80">
              Explore Online MBA, Online MCA, BBA, BCA and open university tracks — and learn what UGC-DEB checks matter before you enrol.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <WhatsAppEnquiryButton
                kind="course"
                courseName="Online Degree (MBA / MCA / BBA / BCA)"
                country="India"
                studyMode="Online / Distance"
                location="online_degrees_hero"
                className="btn bg-[#128C7E] !min-h-12 !px-6 text-white hover:bg-[#0f766a]"
              >
                Enquire on WhatsApp
              </WhatsAppEnquiryButton>
              <EnquiryButton className="btn btn-gold !min-h-12 !px-6" note="Online degree guidance">
                Get Free Guidance
              </EnquiryButton>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-white/15 bg-navy-sec p-2">
              <div className="relative aspect-[3/2] overflow-hidden rounded-2xl">
                <Image
                  src="/images/professionals-study.jpg"
                  alt="Learners evaluating UGC-entitled online university degrees"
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

      <section className="wrap pt-16 md:pt-20">
        <div className="rounded-3xl border border-line bg-mist/70 p-7 md:p-10">
          <h2 className="text-2xl font-bold text-navy">Before choosing an online or distance university</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              "Confirm UGC-DEB entitlement for your exact intake year",
              "Verify exam pattern (remote proctored vs physical test centre)",
              "Compare total cost including exam and project fees",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5 rounded-xl border border-line bg-white p-4 text-sm font-medium text-ink">
                <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <Link href="/resources/online-degree-checklist" className="btn btn-text text-sm">
              Read the full Online Degree Verification Checklist →
            </Link>
            <Link href="/online-universities-in-india" className="chip !min-h-8 !px-3 text-xs">Online Universities</Link>
            <Link href="/online-mba" className="chip !min-h-8 !px-3 text-xs">Online MBA</Link>
            <Link href="/online-mca" className="chip !min-h-8 !px-3 text-xs">Online MCA</Link>
          </div>
        </div>
      </section>

      {ONLINE_UNIS.length > 0 && (
        <section className="wrap pt-16 md:pt-20" aria-labelledby="online-unis-h">
          <SectionHead
            eyebrow="Verified Public Profiles"
            title="Online & open universities in India"
            action={{ label: "Browse online institutions", href: "/universities?category=online" }}
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {ONLINE_UNIS.map((u) => (
              <UniversityCard key={u.slug} u={u} />
            ))}
          </div>
        </section>
      )}

      <section className="wrap pt-16 md:pt-20" aria-labelledby="online-courses-h">
        <SectionHead
          eyebrow="Popular Online Courses"
          title="Online MBA, Online MCA, BBA, BCA & Distance Degrees"
          action={{ label: "All online courses", href: "/courses?mode=Online" }}
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {ONLINE_COURSES.map((c) => (
            <CourseCard key={c.slug} c={c} />
          ))}
        </div>
      </section>

      <section className="wrap grid gap-10 pt-16 md:pt-20 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-4">
          <h2 className="text-[28px] font-bold leading-[1.15] text-navy">Questions on online &amp; distance degrees</h2>
        </div>
        <div className="lg:col-span-8">
          <Faq items={onlineFaqs} defaultOpen={0} />
        </div>
      </section>
    </>
  );
}
