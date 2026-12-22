import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRight, Calendar, ChevronRight, Clock, UserCheck } from "lucide-react";
import { articles, getArticle } from "@/lib/data/content";
import { getCourse } from "@/lib/data/courses";
import { getUniversity } from "@/lib/data/universities";
import { articleJsonLd, breadcrumbJsonLd, faqPageJsonLd } from "@/lib/seo";
import Faq from "@/components/ui/Faq";
import PageViewTracker from "@/components/privacy/PageViewTracker";
import EnquiryButton from "@/components/forms/EnquiryButton";
import WhatsAppEnquiryButton from "@/components/forms/WhatsAppEnquiryButton";

export const dynamicParams = false;
export const generateStaticParams = () => articles.map((a) => ({ slug: a.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  return {
    title: a.seoTitle || a.title,
    description: a.metaDescription || a.summary,
    alternates: { canonical: `/resources/${a.slug}` },
    openGraph: {
      type: "article",
      title: a.seoTitle || a.title,
      description: a.metaDescription || a.summary,
      publishedTime: a.publishedAt,
      modifiedTime: a.updatedAt,
      images: [{ url: a.featuredImage.src, alt: a.featuredImage.alt }],
    },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();

  const relatedArticles = (a.relatedSlugs ?? [])
    .map(getArticle)
    .filter((x): x is NonNullable<typeof x> => Boolean(x));
  const fallbackRelated =
    relatedArticles.length > 0
      ? relatedArticles
      : articles.filter((x) => x.slug !== a.slug).slice(0, 2);

  const relatedCourses = (a.relatedCourseSlugs ?? [])
    .map(getCourse)
    .filter((x): x is NonNullable<typeof x> => Boolean(x));
  const relatedUniversities = (a.relatedUniversitySlugs ?? [])
    .map(getUniversity)
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const hasToc = Boolean(a.sections && a.sections.length > 1);
  const articleFaqs = a.faqs?.map((f) => ({ ...f, topic: a.category })) ?? [];

  const schemas = [
    articleJsonLd(a),
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Resources", path: "/resources" },
      { name: a.title, path: `/resources/${a.slug}` },
    ]),
    ...(articleFaqs.length > 0 ? [faqPageJsonLd(articleFaqs)] : []),
  ];

  return (
    <article className="wrap py-10 md:py-16">
      <PageViewTracker event="resource_article_view" slug={a.slug} title={a.title} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schemas),
        }}
      />

      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-sm text-slate">
        <Link href="/" className="hover:text-navy">Home</Link>
        <ChevronRight size={14} aria-hidden="true" />
        <Link href="/resources" className="hover:text-navy">Resources</Link>
        <ChevronRight size={14} aria-hidden="true" />
        <span className="text-ink">{a.category}</span>
      </nav>

      <header className="max-w-[78ch]">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-emerald">{a.category}</p>
        <h1 className="mt-2 text-[32px] font-bold leading-[1.1] text-navy md:text-[46px]">{a.title}</h1>
        <p className="mt-4 text-[17.5px] leading-relaxed text-slate">{a.summary}</p>

        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-line py-3.5 text-xs text-slate">
          <span className="inline-flex items-center gap-1.5 font-medium text-navy">
            <UserCheck size={14} className="text-emerald" aria-hidden="true" />
            {a.author.name} · {a.author.role}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar size={14} aria-hidden="true" />
            Published {a.publishedAt} (Updated {a.updatedAt})
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock size={14} aria-hidden="true" />
            {a.minutes} min read
          </span>
        </div>
      </header>

      <div className="mt-8 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-line bg-mist">
            <Image
              src={a.featuredImage.src}
              alt={a.featuredImage.alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 760px"
              className="object-cover"
            />
          </div>

          {hasToc && (
            <nav aria-label="Table of contents" className="mt-8 rounded-2xl border border-line bg-mist/70 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-navy">In this guide</p>
              <ol className="mt-3 space-y-1.5 text-sm">
                {a.sections!.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="font-medium text-emerald-deep hover:underline">
                      {s.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          <div className="prose-copy mt-8">
            {a.sections && a.sections.length > 0 ? (
              a.sections.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-24">
                  <h2>{section.heading}</h2>
                  {section.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                  {section.subheadings &&
                    section.subheadings.map((sub) => (
                      <div key={sub.title} className="mt-4">
                        <h3>{sub.title}</h3>
                        <p>{sub.body}</p>
                      </div>
                    ))}
                  {section.bullets && section.bullets.length > 0 && (
                    <ul>
                      {section.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))
            ) : (
              a.body.map((p, i) => <p key={i}>{p}</p>)
            )}
          </div>

          {articleFaqs.length > 0 && (
            <section aria-labelledby="article-faq-h" className="mt-12">
              <h2 id="article-faq-h" className="text-2xl font-bold text-navy">Frequently asked questions</h2>
              <div className="mt-4">
                <Faq items={articleFaqs} defaultOpen={0} />
              </div>
            </section>
          )}

          {(relatedCourses.length > 0 || relatedUniversities.length > 0 || (a.relatedSeoLinks && a.relatedSeoLinks.length > 0)) && (
            <section aria-labelledby="article-links-h" className="mt-12 rounded-2xl border border-line bg-mist/60 p-6">
              <h2 id="article-links-h" className="text-lg font-bold text-navy">
                Related programmes, universities &amp; guides
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {relatedCourses.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate">Programmes</p>
                    <ul className="mt-2 space-y-1.5 text-sm">
                      {relatedCourses.map((c) => (
                        <li key={c.slug}>
                          <Link href={`/courses/${c.slug}`} className="inline-flex items-center gap-1 font-semibold text-navy hover:text-emerald">
                            {c.title} <ArrowRight size={13} aria-hidden="true" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {relatedUniversities.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate">Universities</p>
                    <ul className="mt-2 space-y-1.5 text-sm">
                      {relatedUniversities.map((u) => (
                        <li key={u.slug}>
                          <Link href={`/universities/${u.slug}`} className="inline-flex items-center gap-1 font-semibold text-navy hover:text-emerald">
                            {u.name} <ArrowRight size={13} aria-hidden="true" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {a.relatedSeoLinks && a.relatedSeoLinks.length > 0 && (
                  <div className="sm:col-span-2 border-t border-line pt-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate">Dedicated Admission Guides</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {a.relatedSeoLinks.map((lnk) => (
                        <Link key={lnk.href} href={lnk.href} className="chip !min-h-8 !px-3 text-xs">
                          {lnk.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </section>
          )}

          {fallbackRelated.length > 0 && (
            <section aria-labelledby="related-articles-h" className="mt-12 border-t border-line pt-8">
              <h2 id="related-articles-h" className="text-xl font-bold text-navy">Related guides</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {fallbackRelated.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/resources/${rel.slug}`}
                    className="card-surface block p-5"
                  >
                    <span className="text-xs font-semibold text-emerald">{rel.category} · {rel.minutes} min</span>
                    <h3 className="mt-2 text-base font-bold text-navy">{rel.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate">{rel.summary}</p>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>

        <aside className="lg:col-span-4">
          <div className="sticky top-24 space-y-4">
            <div className="rounded-2xl border border-line bg-white p-6 shadow-xs">
              <h2 className="text-lg font-bold text-navy">Need personalised admission guidance?</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate">
                Ask our advisory team how this guide applies to your marks, budget and target university. Guidance only — never a guarantee of admission.
              </p>
              <div className="mt-5 space-y-2.5">
                <WhatsAppEnquiryButton
                  kind="general"
                  location="article_sidebar"
                  message={`Hello Yuktaro Team,\n\nI read "${a.title}" and would like personalised admission guidance.\n\nPlease contact me.\n\nThank you.`}
                  className="btn w-full bg-[#128C7E] text-white hover:bg-[#0f766a]"
                >
                  Enquire on WhatsApp
                </WhatsAppEnquiryButton>
                <EnquiryButton className="btn btn-primary w-full" note={`Article: ${a.title}`}>
                  Get Free Guidance
                </EnquiryButton>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </article>
  );
}
