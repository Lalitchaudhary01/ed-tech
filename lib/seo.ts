import type { Article, Faq } from "./data/content";
import type { Course } from "./data/courses";
import type { University } from "./data/universities";
import { site } from "./site";

const baseUrl = () => site.url.replace(/\/$/, "");

export function websiteJsonLd() {
  const url = baseUrl();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${url}/courses?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function faqPageJsonLd(items: ReadonlyArray<Pick<Faq, "q" | "a">>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

export function breadcrumbJsonLd(crumbs: ReadonlyArray<{ name: string; path: string }>) {
  const url = baseUrl();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: c.name,
      item: `${url}${c.path}`,
    })),
  };
}

export function courseJsonLd(course: Course, providers: University[]) {
  const url = baseUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    description: course.overview,
    url: `${url}/courses/${course.slug}`,
    educationalLevel: course.level,
    courseMode: course.modes,
    provider: providers.map((u) => ({
      "@type": "EducationalOrganization",
      name: u.name,
      url: `${url}/universities/${u.slug}`,
    })),
  };
}

export function universityJsonLd(u: University) {
  const url = baseUrl();
  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: u.name,
    description: u.overview,
    url: `${url}/universities/${u.slug}`,
    ...(u.websiteUrl ? { sameAs: u.websiteUrl } : {}),
    address: {
      "@type": "PostalAddress",
      addressLocality: u.city,
      addressRegion: u.state,
      addressCountry: u.country,
    },
  };
}

export function articleJsonLd(article: Article) {
  const url = baseUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.seoTitle || article.title,
    description: article.metaDescription || article.summary,
    image: `${url}${article.featuredImage.src}`,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    mainEntityOfPage: `${url}/resources/${article.slug}`,
    author: {
      "@type": "Organization",
      name: article.author.name,
    },
    publisher: {
      "@type": "Organization",
      name: site.name,
      url,
    },
  };
}
