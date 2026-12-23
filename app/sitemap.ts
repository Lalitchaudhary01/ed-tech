import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { courses } from "@/lib/data/courses";
import { universities } from "@/lib/data/universities";
import { articles } from "@/lib/data/content";
import { seoPages } from "@/lib/data/seo-pages";
import { getAllIndianStatesSummary, queryInstitutions } from "@/lib/services/institutions-store";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");
  const indianStates = getAllIndianStatesSummary();
  const topColleges = queryInstitutions({ kind: "college", limit: 30, sort: "programmes" }).items;

  const statics = [
    "",
    "/courses",
    "/universities",
    "/colleges",
    "/study-in-india",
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
    ...indianStates.map((st) => ({ url: `${base}/universities-in-india/${st.slug}` })),
    ...courses.map((c) => ({ url: `${base}/courses/${c.slug}` })),
    ...universities.map((u) => ({ url: `${base}/universities/${u.slug}` })),
    ...topColleges.map((col) => ({ url: `${base}/colleges/${col.slug}` })),
    ...articles.map((a) => ({ url: `${base}/resources/${a.slug}` })),
  ];
}
