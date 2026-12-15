import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { articles, getArticle } from "@/lib/data/content";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/seo";
import EnquiryButton from "@/components/forms/EnquiryButton";

export const dynamicParams = false;
export const generateStaticParams = () => articles.map((a) => ({ slug: a.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  return a ? { title: a.title, description: a.summary, alternates: { canonical: `/resources/${a.slug}` } } : {};
}

export default async function Article({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();
  return (
    <article className="wrap py-14 md:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            articleJsonLd(a),
            breadcrumbJsonLd([
              { name: "Resources", path: "/resources" },
              { name: a.title, path: `/resources/${a.slug}` },
            ]),
          ]),
        }}
      />
      <Link href="/resources" className="text-sm font-medium text-emerald-deep hover:text-navy">All resources</Link>
      <p className="mt-6 text-sm text-slate">{a.category}, {a.minutes} min read</p>
      <h1 className="mt-2 max-w-[24ch] text-[34px] font-semibold leading-[1.1] md:text-[48px]">{a.title}</h1>
      <div className="prose-copy mt-8">
        {a.body.map((p, i) => <p key={i}>{p}</p>)}
      </div>
      <div className="mt-12 max-w-[68ch] rounded-xl bg-mist p-6">
        <h2 className="text-lg font-semibold">Want to talk it through?</h2>
        <p className="mt-1 text-[15px] text-slate">A counsellor can apply this to your situation. General guidance only, not a guarantee of any outcome.</p>
        <EnquiryButton className="btn btn-primary mt-4" note={`Read: ${a.title}`}>Talk to a counsellor</EnquiryButton>
      </div>
    </article>
  );
}
