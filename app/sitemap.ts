import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { courses } from "@/lib/data/courses";
import { universities } from "@/lib/data/universities";
import { articles } from "@/lib/data/content";

import { seoPages } from "@/lib/data/seo-pages";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");
  const statics = [
    "",
    "/courses",
    "/universities",
    "/study-in-india",
    "/study-abroad",
    "/online-degrees",
    ...Object.keys(seoPages).map((slug) => `/${slug}`),
    "/working-professionals",
    "/students",
    "/career-guidance",
    "/compare",
    "/partner-with-us",
    "/resources",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms",
    "/disclaimer",
  ];
  return [
    ...statics.map((p) => ({ url: `${base}${p}` })),
    ...courses.map((c) => ({ url: `${base}/courses/${c.slug}` })),
    ...universities.map((u) => ({ url: `${base}/universities/${u.slug}` })),
    ...articles.map((a) => ({ url: `${base}/resources/${a.slug}` })),
  ];
}
