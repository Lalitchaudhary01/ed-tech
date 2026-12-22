import type { Metadata } from "next";
import SeoLandingPage from "@/components/seo/SeoLandingPage";
import { seoPages } from "@/lib/data/seo-pages";

const config = seoPages["private-universities-in-india"];

export const metadata: Metadata = {
  title: config.seoTitle,
  description: config.metaDescription,
  alternates: { canonical: `/${config.slug}` },
};

export default function Page() {
  return <SeoLandingPage config={config} />;
}
