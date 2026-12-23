import { SectionHead } from "@/components/ui";
import InstitutionCard from "@/components/directory/InstitutionCard";
import { queryInstitutions } from "@/lib/services/institutions-store";

export default function PopularCollegesSection() {
  const topColleges = queryInstitutions({
    kind: "college",
    sort: "programmes",
    limit: 3,
  });

  if (topColleges.items.length === 0) return null;

  return (
    <section className="py-16 md:py-20" aria-labelledby="popular-colleges-h">
      <div className="wrap">
        <SectionHead
          eyebrow="Popular Colleges"
          title="Explore Indian colleges by district & course"
          intro="Browse government, autonomous, engineering and management colleges sourced from AICTE approval directories."
          action={{ label: `Explore ${topColleges.total.toLocaleString("en-IN")}+ colleges`, href: "/colleges" }}
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {topColleges.items.map((col) => (
            <InstitutionCard key={col.id} item={col} />
          ))}
        </div>
      </div>
    </section>
  );
}
