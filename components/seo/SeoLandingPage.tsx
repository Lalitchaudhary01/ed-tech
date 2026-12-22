import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ChevronRight, ExternalLink } from "lucide-react";
import EnquiryButton from "@/components/forms/EnquiryButton";
import WhatsAppEnquiryButton from "@/components/forms/WhatsAppEnquiryButton";
import { CourseCard, DemoNotice, SectionHead, UniversityCard } from "@/components/ui";
import Faq from "@/components/ui/Faq";
import { courses } from "@/lib/data/courses";
import type { SeoLandingConfig } from "@/lib/data/seo-pages";
import { universities } from "@/lib/data/universities";
import { breadcrumbJsonLd, faqPageJsonLd } from "@/lib/seo";

export default function SeoLandingPage({ config }: { config: SeoLandingConfig }) {
  const matchedUniversities = config.universitySlugs
    .map((slug) => universities.find((u) => u.slug === slug))
    .filter((u): u is NonNullable<typeof u> => Boolean(u));

  const matchedCourses = config.courseSlugs
    .map((slug) => courses.find((c) => c.slug === slug))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  const schemas = [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      config.breadcrumbParent,
      { name: config.breadcrumbLabel, path: `/${config.slug}` },
    ]),
    faqPageJsonLd(config.faqs),
  ];

  const isNavy = config.tone === "navy";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
      />

      <section className={isNavy ? "bg-navy text-white" : "border-b border-line bg-mist"}>
        <div className="wrap grid items-center gap-10 py-12 md:py-18 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <nav
              aria-label="Breadcrumb"
              className={`mb-4 flex flex-wrap items-center gap-1.5 text-sm ${
                isNavy ? "text-white/70" : "text-slate"
              }`}
            >
              <Link href="/" className={isNavy ? "hover:text-white" : "hover:text-navy"}>Home</Link>
              <ChevronRight size={14} aria-hidden="true" />
              <Link href={config.breadcrumbParent.path} className={isNavy ? "hover:text-white" : "hover:text-navy"}>
                {config.breadcrumbParent.name}
              </Link>
              <ChevronRight size={14} aria-hidden="true" />
              <span className={isNavy ? "text-white" : "text-navy"}>{config.breadcrumbLabel}</span>
            </nav>

            <p className={`text-xs font-semibold uppercase tracking-[0.12em] ${isNavy ? "text-gold" : "text-emerald"}`}>
              {config.eyebrow}
            </p>
            <h1 className={`mt-3 max-w-[20ch] text-[34px] font-bold leading-[1.08] md:text-[48px] ${isNavy ? "!text-white" : "text-navy"}`}>
              {config.h1}
            </h1>
            <p className={`mt-4 max-w-[58ch] text-[17.5px] leading-relaxed ${isNavy ? "text-white/80" : "text-slate"}`}>
              {config.intro}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <WhatsAppEnquiryButton
                kind={config.whatsappConfig.kind}
                courseName={config.whatsappConfig.courseName}
                country={config.whatsappConfig.country}
                studyMode={config.whatsappConfig.studyMode}
                location={`seo_${config.slug.replace(/-/g, "_")}`}
                className="btn bg-[#128C7E] !min-h-12 !px-6 text-white hover:bg-[#0f766a]"
              >
                {config.whatsappConfig.ctaLabel}
              </WhatsAppEnquiryButton>
              <EnquiryButton
                className={`btn !min-h-12 !px-6 ${isNavy ? "btn-gold" : "btn-primary"}`}
                note={`Enquiry from ${config.breadcrumbLabel}`}
              >
                Get Free Guidance
              </EnquiryButton>
            </div>
            <p className={`mt-4 text-xs ${isNavy ? "text-white/60" : "text-slate"}`}>
              Yuktaro offers transparent guidance only — never guaranteeing admission, visas or job placements.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className={`overflow-hidden rounded-3xl border p-2 ${isNavy ? "border-white/15 bg-navy-sec" : "border-line bg-white shadow-xs"}`}>
              <div className="relative aspect-[3/2] overflow-hidden rounded-2xl">
                <Image
                  src={config.image.src}
                  alt={config.image.alt}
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

      <section className="wrap pt-14 md:pt-18">
        <SectionHead title={config.overviewHeading} />
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="prose-copy lg:col-span-7">
            {config.overviewParagraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="space-y-3 lg:col-span-5">
            {config.keyHighlights.map((h) => (
              <div key={h.title} className="rounded-2xl border border-line bg-mist/60 p-5">
                <h3 className="text-base font-bold text-navy">{h.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate">{h.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {matchedUniversities.length > 0 && (
        <section className="wrap pt-14 md:pt-18">
          <SectionHead
            eyebrow="University Discovery"
            title={config.universitySectionTitle}
            action={{ label: "Browse full directory", href: `/universities?country=${encodeURIComponent(config.whatsappConfig.country)}` }}
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {matchedUniversities.map((u) => (
              <UniversityCard key={u.slug} u={u} />
            ))}
          </div>
          <div className="mt-5">
            <DemoNotice />
          </div>
        </section>
      )}

      {matchedCourses.length > 0 && (
        <section className="wrap pt-14 md:pt-18">
          <SectionHead
            eyebrow="Relevant Programmes"
            title={config.courseSectionTitle}
            action={{ label: "Explore all courses", href: "/courses" }}
          />
          <div className="grid gap-5 md:grid-cols-3">
            {matchedCourses.map((c) => (
              <CourseCard key={c.slug} c={c} />
            ))}
          </div>
        </section>
      )}

      <section className="wrap pt-14 md:pt-18">
        <div className="rounded-3xl border border-line bg-mist p-7 md:p-10">
          <h2 className="text-2xl font-bold text-navy">{config.admissionHeading}</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-3">
            {config.admissionPoints.map((pt) => (
              <li key={pt} className="flex items-start gap-2.5 rounded-2xl border border-line bg-white p-4 text-sm leading-relaxed text-ink">
                <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald" aria-hidden="true" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm leading-relaxed text-slate">
            <strong className="text-navy">Eligibility note:</strong> {config.eligibilityNote}
          </p>
          {config.officialLinks && config.officialLinks.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-4 border-t border-line pt-4">
              {config.officialLinks.map((lnk) => (
                <a
                  key={lnk.url}
                  href={lnk.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-emerald"
                >
                  Official Source: {lnk.label}
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="wrap grid gap-10 pt-14 md:pt-18 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-4">
          <h2 className="text-[28px] font-bold leading-[1.15] text-navy">Frequently asked questions</h2>
          <p className="mt-3 text-[15px] text-slate">Verified answers before you shortlist or apply.</p>
        </div>
        <div className="lg:col-span-8">
          <Faq items={config.faqs} defaultOpen={0} />
        </div>
      </section>

      <section className="wrap pt-14 md:pt-18">
        <SectionHead eyebrow="Related Guides & Pages" title="Continue exploring" />
        <div className="grid gap-4 md:grid-cols-3">
          {config.relatedLinks.map((rel) => (
            <Link key={rel.href} href={rel.href} className="card-surface group block p-5">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-navy group-hover:text-emerald">{rel.label}</h3>
                <ArrowRight size={15} className="text-slate transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </div>
              <p className="mt-1.5 text-sm text-slate">{rel.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
