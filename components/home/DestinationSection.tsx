import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { SectionHead } from "@/components/ui";

const DESTINATIONS = [
  {
    title: "Study in India",
    href: "/study-in-india",
    cta: "Explore Study in India",
    image: "/images/study-india.jpg",
    alt: "Students studying together inside an Indian university library and courtyard",
    badge: "Domestic & Online Pathways",
    summary:
      "Compare central, state, private and online universities across disciplines with clear eligibility and learning-mode guidance.",
    points: [
      "Undergraduate programmes (BBA, BCA, B.Tech, B.Com)",
      "Postgraduate programmes (MBA, MCA, M.Tech, MSc)",
      "UGC-aligned online and flexible degrees",
      "Executive and working-professional tracks",
    ],
  },
  {
    title: "Study Abroad",
    href: "/study-abroad",
    cta: "Explore Study Abroad",
    image: "/images/study-abroad.jpg",
    alt: "Classic international university architecture and courtyard with students",
    badge: "International Destinations",
    summary:
      "Plan undergraduate and postgraduate applications abroad with structured entry requirements, timelines and transparent process support.",
    points: [
      "United Kingdom",
      "Canada",
      "Australia",
      "Germany & other supported destinations",
    ],
  },
] as const;

export default function DestinationSection() {
  return (
    <section className="py-16 md:py-22" aria-labelledby="destinations-h">
      <div className="wrap">
        <SectionHead
          eyebrow="Study Destinations"
          title="Choose where your next degree takes shape"
          intro="Compare opportunities across Indian campuses, accredited online formats and leading global study destinations."
        />
        <div className="grid gap-6 lg:grid-cols-2">
          {DESTINATIONS.map((dest) => (
            <article
              key={dest.title}
              className="card-surface group flex flex-col overflow-hidden"
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-mist">
                <Image
                  src={dest.image}
                  alt={dest.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 580px"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <span className="absolute left-4 top-4 rounded-full bg-navy/90 px-3 py-1 text-xs font-semibold text-gold backdrop-blur">
                  {dest.badge}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6 md:p-8">
                <h3 className="text-2xl font-bold text-navy">{dest.title}</h3>
                <p className="mt-2.5 text-[15.5px] leading-relaxed text-slate">
                  {dest.summary}
                </p>
                <ul className="mt-5 grid gap-2 border-y border-line py-4 sm:grid-cols-2">
                  {dest.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2 text-sm text-ink">
                      <Check size={16} className="mt-0.5 shrink-0 text-emerald" aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <Link href={dest.href} className="btn btn-primary">
                    {dest.cta}
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
