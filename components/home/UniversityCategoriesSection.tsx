import Link from "next/link";
import { ArrowRight, Building2, GraduationCap, Landmark, Laptop, School, ShieldCheck } from "lucide-react";
import { SectionHead } from "@/components/ui";

const INSTITUTION_CATEGORIES = [
  {
    icon: Landmark,
    title: "Central Universities",
    description: "Public universities established by Acts of Parliament using CUET and national entrance routes.",
    href: "/universities?category=Central+Universities",
  },
  {
    icon: Building2,
    title: "State Universities",
    description: "Public state institutions overseeing campus departments and regional affiliated colleges.",
    href: "/universities?category=State+Universities",
  },
  {
    icon: GraduationCap,
    title: "Private Universities",
    description: "UGC-recognised private universities offering flexible intakes and multi-disciplinary tracks.",
    href: "/universities?category=Private+Universities",
  },
  {
    icon: ShieldCheck,
    title: "Deemed Universities",
    description: "Deemed-to-be universities specialising across engineering, health sciences and management.",
    href: "/universities?category=Deemed+Universities",
  },
  {
    icon: Laptop,
    title: "Open & Online Universities",
    description: "UGC-DEB entitled online and distance universities tailored for remote learners and professionals.",
    href: "/online-universities-in-india",
  },
  {
    icon: School,
    title: "Engineering, Management & Autonomous Colleges",
    description: "Government, autonomous and AICTE-listed colleges across all districts of India.",
    href: "/colleges",
  },
] as const;

export default function UniversityCategoriesSection() {
  return (
    <section className="py-16 md:py-20" aria-labelledby="uni-categories-h">
      <div className="wrap">
        <SectionHead
          eyebrow="University Categories"
          title="Understand Indian higher education categories"
          intro="Compare Central, State, Private, Deemed, Open universities and affiliated colleges cleanly."
          action={{ label: "Compare all Indian universities", href: "/universities-in-india" }}
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {INSTITUTION_CATEGORIES.map((cat) => (
            <Link key={cat.title} href={cat.href} className="card-surface group flex flex-col p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-mist text-navy">
                <cat.icon size={20} aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-[18.5px] font-bold text-navy">{cat.title}</h3>
              <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-slate">{cat.description}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-emerald-deep">
                Explore category <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
