import Link from "next/link";
import { ArrowRight, Globe2 } from "lucide-react";
import { SectionHead } from "@/components/ui";

const COUNTRIES = [
  {
    name: "United Kingdom",
    highlight: "One-year taught Master's & 3-year undergraduate honours options across business, computing and sciences.",
    href: "/study-in-uk",
  },
  {
    name: "Canada",
    highlight: "Undergraduate, graduate diplomas and Master's degrees with structured co-op and research pathways.",
    href: "/study-in-canada",
  },
  {
    name: "Australia",
    highlight: "Coursework Master's, STEM and health programmes supported across major metropolitan campuses.",
    href: "/study-in-australia",
  },
  {
    name: "Germany",
    highlight: "Engineering, technology and English-taught graduate tracks with clear academic preparation steps.",
    href: "/study-in-germany",
  },
] as const;

export default function StudyAbroadShowcaseSection() {
  return (
    <section className="py-16 md:py-22" aria-labelledby="abroad-showcase-h">
      <div className="wrap">
        <SectionHead
          eyebrow="Study Abroad"
          title="Explore international education destinations"
          intro="Understand entry requirements, academic intakes and official documentation checklists before choosing an overseas university."
          action={{ label: "Explore Study Abroad", href: "/study-abroad" }}
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {COUNTRIES.map((country) => (
            <Link
              key={country.name}
              href={country.href}
              className="card-surface group flex flex-col p-6"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-mist text-navy">
                  <Globe2 size={18} aria-hidden="true" />
                </span>
                <ArrowRight size={16} className="text-slate transition-transform group-hover:translate-x-0.5 group-hover:text-emerald" aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-[19px] font-bold text-navy">{country.name}</h3>
              <p className="mt-2.5 text-[14px] leading-relaxed text-slate">{country.highlight}</p>
            </Link>
          ))}
        </div>

        <div className="mt-8 flex justify-start">
          <Link href="/study-abroad" className="btn btn-primary">
            Explore International Education
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
