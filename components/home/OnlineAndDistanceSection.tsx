import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { SectionHead } from "@/components/ui";

const ONLINE_ROUTES = [
  {
    title: "Online & Distance Degrees",
    href: "/online-degrees",
    cta: "Explore Online Degrees",
    image: "/images/study-india.jpg",
    alt: "Students studying together on an Indian university campus",
    badge: "UGC-DEB Verification",
    summary:
      "Compare central open universities (IGNOU) and UGC-entitled Online MBA, Online MCA, BBA and BCA programmes across India.",
    points: [
      "UGC-DEB entitlement & DEB-ID checks",
      "Online MBA & Online MCA tracks",
      "Open & distance UG/PG degrees",
      "Exam centre & fee transparency",
    ],
  },
  {
    title: "Indian Campus Degrees",
    href: "/study-in-india",
    cta: "Explore Study in India",
    image: "/images/hero-campus.jpg",
    alt: "Students walking across an Indian higher education campus",
    badge: "UG & PG Campuses",
    summary:
      "Plan full-time engineering, management, law, commerce and health sciences degrees across Central, State and Private Indian institutions.",
    points: [
      "CUET, JEE Main, CAT & CLAT paths",
      "Central & State public universities",
      "Affiliated & autonomous colleges",
      "Verified prospectus & eligibility guidance",
    ],
  },
] as const;

export default function OnlineAndDistanceSection() {
  return (
    <section className="border-t border-line bg-mist/40 py-16 md:py-20" aria-labelledby="online-distance-h">
      <div className="wrap">
        <SectionHead
          eyebrow="Campus & Flexible Modes"
          title="Online, distance & full-time study in India"
          intro="Compare structured classroom programmes alongside flexible UGC-entitled online and open distance learning pathways."
        />
        <div className="grid gap-6 lg:grid-cols-2">
          {ONLINE_ROUTES.map((item) => (
            <article key={item.title} className="card-surface group flex flex-col overflow-hidden">
              <div className="relative aspect-[16/9] overflow-hidden bg-mist">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 580px"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <span className="absolute left-4 top-4 rounded-full bg-navy/90 px-3 py-1 text-xs font-semibold text-gold backdrop-blur">
                  {item.badge}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6 md:p-8">
                <h3 className="text-2xl font-bold text-navy">{item.title}</h3>
                <p className="mt-2.5 text-[15.5px] leading-relaxed text-slate">{item.summary}</p>
                <ul className="mt-5 grid gap-2 border-y border-line py-4 sm:grid-cols-2">
                  {item.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2 text-sm text-ink">
                      <Check size={16} className="mt-0.5 shrink-0 text-emerald" aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <Link href={item.href} className="btn btn-primary">
                    {item.cta}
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
