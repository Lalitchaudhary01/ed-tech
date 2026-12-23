import Link from "next/link";
import type { Metadata } from "next";
import { Building2 } from "lucide-react";
import SeoLandingPage from "@/components/seo/SeoLandingPage";
import { SectionHead } from "@/components/ui";
import { seoPages } from "@/lib/data/seo-pages";
import { getAllIndianStatesSummary } from "@/lib/services/institutions-store";

const config = seoPages["universities-in-india"];

export const metadata: Metadata = {
  title: config.seoTitle,
  description: config.metaDescription,
  alternates: { canonical: `/${config.slug}` },
};

export default function Page() {
  const states = getAllIndianStatesSummary();

  return (
    <>
      <SeoLandingPage config={config} />
      <section className="wrap pb-16 pt-4 md:pb-22" aria-labelledby="all-indian-states-h">
        <SectionHead
          eyebrow="Browse by State & UT"
          title="Explore Indian Universities & Colleges by State"
          intro={`State-wise counts and directories across ${states.length} Indian states and union territories.`}
          action={{ label: "Open College Directory", href: "/colleges" }}
        />
        <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {states.map((st) => (
            <Link
              key={st.slug}
              href={`/universities-in-india/${st.slug}`}
              className="card-surface flex items-center justify-between gap-3 p-4 hover:!border-navy"
            >
              <div>
                <p className="font-bold text-navy">{st.name}</p>
                <p className="mt-0.5 text-xs text-slate">
                  {st.universityCount} Univ · {st.collegeCount.toLocaleString("en-IN")} Colleges
                </p>
              </div>
              <Building2 size={18} className="shrink-0 text-emerald" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
