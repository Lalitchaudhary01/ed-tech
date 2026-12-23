import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { SectionHead } from "@/components/ui";
import { articles } from "@/lib/data/content";

export default function HomeResourcesSection() {
  const picks = articles.filter((a) => a.featured).slice(0, 3);

  return (
    <section className="py-16 md:py-20" aria-labelledby="home-resources-h">
      <div className="wrap">
        <SectionHead
          eyebrow="Educational Resources"
          title="Indian admission guides & checklists"
          intro="Original articles covering university selection, Online MBA comparisons, engineering college checks and entrance eligibility."
          action={{ label: "Read all guides", href: "/resources" }}
        />

        <div className="grid gap-6 md:grid-cols-3">
          {picks.map((a) => (
            <article key={a.slug} className="card-surface group relative flex flex-col overflow-hidden">
              <div className="relative aspect-[16/9] overflow-hidden bg-mist">
                <Image
                  src={a.featuredImage.src}
                  alt={a.featuredImage.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 380px"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-2 text-xs font-medium text-emerald">
                  <span>{a.category}</span>
                  <span className="text-slate">·</span>
                  <span className="inline-flex items-center gap-1 text-slate">
                    <Clock size={12} aria-hidden="true" /> {a.minutes} min read
                  </span>
                </div>
                <h3 className="mt-2.5 text-[18.5px] font-bold leading-snug text-navy">
                  <Link href={`/resources/${a.slug}`} className="after:absolute after:inset-0 after:content-['']">
                    {a.title}
                  </Link>
                </h3>
                <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-slate">{a.summary}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-navy">
                  Read article <ArrowRight size={13} aria-hidden="true" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
