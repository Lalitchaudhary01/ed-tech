import Link from "next/link";
import { MapPin } from "lucide-react";
import { SectionHead } from "@/components/ui";
import { getAllIndianStatesSummary } from "@/lib/services/institutions-store";

export default function ExploreByStateSection() {
  const states = getAllIndianStatesSummary().slice(0, 12);

  return (
    <section className="py-16 md:py-20" aria-labelledby="explore-by-state-h">
      <div className="wrap">
        <SectionHead
          eyebrow="Explore by State"
          title="Discover Universities & Colleges Across Indian States"
          intro="Select a state or union territory to view verified institution counts, categories and popular degree routes."
          action={{ label: "View all Indian states", href: "/universities-in-india" }}
        />

        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {states.map((st) => (
            <Link
              key={st.slug}
              href={`/universities-in-india/${st.slug}`}
              className="card-surface flex items-start justify-between gap-3 p-5 hover:!border-navy"
            >
              <div>
                <h3 className="text-[17px] font-bold text-navy">{st.name}</h3>
                <p className="mt-1 text-xs text-slate">
                  {st.universityCount} Universities · {st.collegeCount.toLocaleString("en-IN")} Colleges
                </p>
              </div>
              <MapPin size={17} className="mt-0.5 shrink-0 text-emerald" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
