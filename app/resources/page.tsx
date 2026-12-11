import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui";
import { articles } from "@/lib/data/content";

export const metadata: Metadata = {
  title: "Resources and guides",
  description: "Practical guides on choosing courses, comparing fees, online degrees, MBAs and career changes.",
  alternates: { canonical: "/resources" },
};

export default function Resources() {
  return (
    <>
      <PageHero title="Guides for confident decisions" intro="Short, practical reading for students, parents and working professionals." />
      <section className="wrap py-14 md:py-20">
        <ul className="divide-y divide-line border-y border-line">
          {articles.map((a) => (
            <li key={a.slug}>
              <Link href={`/resources/${a.slug}`} className="group grid gap-2 py-7 md:grid-cols-12 md:gap-8">
                <p className="text-sm text-slate md:col-span-2">{a.category}<span className="block">{a.minutes} min read</span></p>
                <div className="md:col-span-9">
                  <h2 className="text-[22px] font-semibold leading-snug group-hover:text-emerald-deep">{a.title}</h2>
                  <p className="mt-2 max-w-[60ch] text-[16px] text-slate">{a.summary}</p>
                </div>
                <ArrowRight size={18} className="hidden self-center justify-self-end text-slate transition-transform group-hover:translate-x-1 md:block" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
