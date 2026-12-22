import { Compass, FileCheck2, Globe2, Scale } from "lucide-react";
import { SectionHead } from "@/components/ui";

const PILLARS = [
  {
    icon: Compass,
    title: "Personalised Education Guidance",
    description:
      "Shortlists shaped around your academic background, career direction, preferred format and budget — never one-size-fits-all.",
  },
  {
    icon: Scale,
    title: "University Comparison",
    description:
      "Evaluate programmes and institutions side by side on eligibility, delivery mode, duration and verified fee disclosures.",
  },
  {
    icon: FileCheck2,
    title: "Admission Assistance",
    description:
      "Structured support from shortlisting and document checklists to application submissions and intake follow-ups.",
  },
  {
    icon: Globe2,
    title: "India and International Opportunities",
    description:
      "Discover full-time Indian campuses, UGC-aligned online degrees and international study routes across one platform.",
  },
] as const;

export default function WhyYuktaroSection() {
  return (
    <section className="border-t border-line bg-mist/60 py-16 md:py-22" aria-labelledby="why-yuktaro-h">
      <div className="wrap">
        <SectionHead
          eyebrow="Why Yuktaro"
          title="Built for clear, informed admission decisions"
          intro="Higher education involves meaningful time and financial commitment. We focus on transparent comparisons and practical guidance."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((item) => (
            <div key={item.title} className="rounded-2xl border border-line bg-white p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-gold">
                <item.icon size={20} aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-[18px] font-bold leading-snug text-navy">{item.title}</h3>
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-slate">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
