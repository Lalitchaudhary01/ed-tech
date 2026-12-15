import Link from "next/link";
import { ArrowRight, Briefcase, GraduationCap } from "lucide-react";

const PATHWAYS = [
  {
    eyebrow: "01 · Students & parents",
    title: "Starting out after Class 10, Class 12, or graduation",
    description:
      "Compare degrees against marks, family budget, entrance exams, and campus location without brochure pressure.",
    primaryHref: "/students",
    primaryLabel: "Explore student guidance",
    secondaryHref: "/courses?level=Undergraduate",
    secondaryLabel: "Browse UG degrees",
    Icon: GraduationCap,
  },
  {
    eyebrow: "02 · Working professionals",
    title: "Growing, switching, or upskilling without leaving your job",
    description:
      "Weigh up Online MBA, Executive MBA, weekend diplomas, and short certifications around your work schedule.",
    primaryHref: "/working-professionals",
    primaryLabel: "Explore professional guidance",
    secondaryHref: "/courses?mode=Online",
    secondaryLabel: "Browse online programmes",
    Icon: Briefcase,
  },
] as const;

export default function PersonaSplitSection() {
  return (
    <section className="wrap py-16 md:py-20" aria-labelledby="persona-split-h">
      <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 id="persona-split-h" className="text-[28px] font-semibold leading-[1.15] md:text-[38px]">
            Two situations. One honest starting point.
          </h2>
          <p className="mt-2 max-w-[58ch] text-[16.5px] text-slate">
            Pick the path that matches where you are right now.
          </p>
        </div>
        <Link href="/career-guidance" className="btn btn-text shrink-0 gap-1.5">
          Not sure? Try our career finder <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {PATHWAYS.map((p) => (
          <article key={p.eyebrow} className="card-surface flex flex-col p-6 md:p-8">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-deep">
                {p.eyebrow}
              </span>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-mist text-navy">
                <p.Icon size={20} aria-hidden="true" />
              </span>
            </div>
            <h3 className="mt-4 text-[22px] font-semibold leading-snug">{p.title}</h3>
            <p className="mt-2.5 text-[15.5px] leading-relaxed text-slate">{p.description}</p>
            <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-line pt-5">
              <Link href={p.primaryHref} className="btn btn-primary">
                {p.primaryLabel}
              </Link>
              <Link href={p.secondaryHref} className="btn btn-text">
                {p.secondaryLabel} <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
