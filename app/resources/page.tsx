import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { PageHero, SectionHead } from "@/components/ui";
import { articles } from "@/lib/data/content";
import { breadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Education Resources, Guides & Admission Insights",
  description:
    "In-depth guides for Indian students and working professionals covering university selection, Online MBA vs Regular MBA, eligibility and entrance pathways in India.",
  alternates: { canonical: "/resources" },
};

const FEATURED_ARTICLES = articles.filter((a) => a.featured);
const MORE_GUIDES = articles.filter((a) => !a.featured);

export default function ResourcesPage() {
  const schema = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Resources", path: "/resources" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <PageHero
        eyebrow="Resources & Guides"
        title="Practical guides for confident education decisions"
        intro="Original reading for Indian students, parents and working professionals comparing Indian universities, colleges, online degrees and entrance criteria."
      />

      <section className="wrap pt-14 md:pt-18" aria-labelledby="featured-guides-h">
        <SectionHead
          eyebrow="In-Depth Guides"
          title="Essential reads before you apply"
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {FEATURED_ARTICLES.map((a) => (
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
                <div className="flex items-center gap-3 text-xs font-medium text-emerald">
                  <span>{a.category}</span>
                  <span className="text-slate">·</span>
                  <span className="inline-flex items-center gap-1 text-slate">
                    <Clock size={12} aria-hidden="true" /> {a.minutes} min read
                  </span>
                </div>
                <h3 className="mt-3 text-[19px] font-bold leading-snug text-navy">
                  <Link href={`/resources/${a.slug}`} className="after:absolute after:inset-0 after:content-['']">
                    {a.title}
                  </Link>
                </h3>
                <p className="mt-2.5 flex-1 text-[14.5px] leading-relaxed text-slate">{a.summary}</p>
                <div className="mt-5 flex items-center justify-between border-t border-line pt-3 text-xs text-slate">
                  <span>Updated {a.updatedAt}</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-navy">
                    Read guide <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap py-16 md:py-22" aria-labelledby="more-guides-h">
        <SectionHead
          eyebrow="Quick Checklists"
          title="More admission checklists & reading"
        />
        <ul className="divide-y divide-line border-y border-line">
          {MORE_GUIDES.map((a) => (
            <li key={a.slug}>
              <Link href={`/resources/${a.slug}`} className="group grid gap-2 py-6 md:grid-cols-12 md:gap-8">
                <p className="flex items-center gap-2 text-sm text-slate md:col-span-3">
                  <BookOpen size={14} className="text-emerald" aria-hidden="true" />
                  <span>{a.category} · {a.minutes} min</span>
                </p>
                <div className="md:col-span-8">
                  <h3 className="text-[20px] font-bold leading-snug text-navy group-hover:text-emerald">{a.title}</h3>
                  <p className="mt-1.5 max-w-[62ch] text-[15px] text-slate">{a.summary}</p>
                </div>
                <ArrowRight size={18} className="hidden self-center justify-self-end text-slate transition-transform group-hover:translate-x-1 md:block" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
