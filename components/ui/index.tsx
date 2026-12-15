import Link from "next/link";
import { ArrowRight, BadgeCheck, Clock, MapPin } from "lucide-react";
import type { Course } from "@/lib/data/courses";
import { disciplines, formatDuration } from "@/lib/data/categories";
import { getUniversity, type University } from "@/lib/data/universities";
import { courses as allCourses } from "@/lib/data/courses";
import CompareToggleButton from "@/components/directory/CompareToggleButton";
import EnquiryButton from "@/components/forms/EnquiryButton";

export function SectionHead({ title, intro, action }: { title: string; intro?: string; action?: { label: string; href: string } }) {
  return (
    <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <h2 className="max-w-[22ch] text-[28px] font-semibold leading-[1.15] md:text-[36px]">{title}</h2>
        {intro && <p className="mt-3 max-w-[58ch] text-[17px] leading-relaxed text-slate">{intro}</p>}
      </div>
      {action && (
        <Link href={action.href} className="btn btn-text shrink-0 gap-1.5 text-[15px]">
          {action.label} <ArrowRight size={16} aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}

export function PageHero({ title, intro, children, tone = "mist" }: { title: string; intro?: string; children?: React.ReactNode; tone?: "mist" | "white" }) {
  return (
    <section className={tone === "mist" ? "bg-mist" : "border-b border-line"}>
      <div className="wrap py-14 md:py-20">
        <h1 className="max-w-[20ch] text-[34px] font-semibold leading-[1.1] md:text-[52px]">{title}</h1>
        {intro && <p className="mt-5 max-w-[60ch] text-[18px] leading-relaxed text-slate">{intro}</p>}
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  );
}

export function DemoNotice({ children }: { children?: React.ReactNode }) {
  return (
    <p className="rounded-lg border border-line bg-white px-4 py-3 text-[13px] leading-relaxed text-slate">
      <span className="font-semibold text-ink">Demo data.</span>{" "}
      {children ?? "Courses and institutions shown here are sample records for this prototype. Fees, rankings and recognition are not shown until verified."}
    </p>
  );
}

export function Pill({ children, tone = "neutral" }: { children: React.ReactNode; tone?: "neutral" | "green" | "navy" | "amber" }) {
  const t = {
    neutral: "bg-mist text-ink/80",
    green: "bg-emerald-tint text-emerald-deep",
    navy: "bg-navy text-white",
    amber: "bg-[var(--color-amber-tint)] text-[var(--color-amber-ink)]",
  }[tone];
  return <span className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium ${t}`}>{children}</span>;
}

export function CourseCard({ c }: { c: Course }) {
  const unis = c.universities.map((s) => getUniversity(s)).filter(Boolean) as University[];
  const discName = disciplines.find((d) => d.slug === c.discipline)?.name;

  return (
    <article className="card-surface group relative flex flex-col p-5">
      <div className="flex flex-wrap items-center gap-1.5">
        <Pill tone="green">{c.level}</Pill>
        {c.modes.map((m) => <Pill key={m}>{m}</Pill>)}
      </div>
      <h3 className="mt-4 text-[18px] font-semibold leading-snug">
        <Link href={`/courses/${c.slug}`} className="after:absolute after:inset-0 after:content-[''] focus-visible:after:rounded-xl">
          {c.title}
        </Link>
      </h3>
      <p className="mt-1 text-xs font-medium text-slate">
        {discName ? `${discName} · ` : ""}
        {unis[0]?.name}
        {unis.length > 1 && ` +${unis.length - 1} more`}
      </p>
      <p className="mb-5 mt-2.5 line-clamp-2 text-[14.5px] leading-relaxed text-ink/80">{c.overview}</p>

      <div className="mt-auto flex flex-wrap items-center gap-3 border-t border-line pt-4 text-sm">
        <dl className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 tabular-nums text-ink/80">
            <Clock size={15} className="text-slate" aria-hidden="true" />
            <dt className="sr-only">Duration</dt>
            <dd>{formatDuration(c.months)}</dd>
          </div>
          {c.fee && (
            <div className="tabular-nums text-ink/80">
              <dt className="sr-only">Verified fee</dt>
              <dd>{c.fee.label}</dd>
            </div>
          )}
        </dl>
        <div className="ml-auto flex items-center gap-2">
          <CompareToggleButton kind="course" slug={c.slug} label={c.title} />
          <EnquiryButton
            className="relative z-10 inline-flex min-h-8 items-center rounded-md bg-emerald-tint px-2.5 py-1 text-xs font-semibold text-emerald-deep transition-colors hover:bg-emerald-deep hover:text-white"
            note={`Interested in ${c.title}`}
          >
            Enquire
          </EnquiryButton>
          <span className="inline-flex items-center gap-1 font-semibold text-emerald-deep">
            Details <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </article>
  );
}

export function PartnerBadge({ u }: { u: University }) {
  return u.partner ? (
    <Pill tone="green"><BadgeCheck size={13} aria-hidden="true" /> Official Partner</Pill>
  ) : (
    <Pill>Information listing</Pill>
  );
}

export function UniversityCard({ u }: { u: University }) {
  const progs = allCourses.filter((c) => c.universities.includes(u.slug));
  return (
    <article className="card-surface group relative flex flex-col p-5">
      <div className="flex items-start justify-between gap-3">
        <PartnerBadge u={u} />
        <span className="text-xs text-slate">{u.type}</span>
      </div>
      <h3 className="mt-4 text-[18px] font-semibold leading-snug">
        <Link href={`/universities/${u.slug}`} className="after:absolute after:inset-0 after:content-[''] focus-visible:after:rounded-xl">
          {u.name}
        </Link>
      </h3>
      <p className="mt-1.5 flex items-center gap-1.5 text-sm text-slate">
        <MapPin size={14} aria-hidden="true" /> {u.city}, {u.state}
      </p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {u.modes.map((m) => (
          <Pill key={m}>{m}</Pill>
        ))}
      </div>
      <p className="mb-5 mt-3 line-clamp-2 text-[14.5px] leading-relaxed text-ink/85">{u.overview}</p>
      <div className="mt-auto flex flex-wrap items-center gap-3 border-t border-line pt-4 text-sm">
        <span className="tabular-nums text-ink/80">{progs.length} programme{progs.length === 1 ? "" : "s"}</span>
        <div className="ml-auto flex items-center gap-3">
          <CompareToggleButton kind="university" slug={u.slug} label={u.name} />
          <span className="inline-flex items-center gap-1 font-semibold text-emerald-deep">
            Profile <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </article>
  );
}

export function Pagination({ page, pages, hrefFor }: { page: number; pages: number; hrefFor: (p: number) => string }) {
  if (pages <= 1) return null;
  const nums = Array.from({ length: pages }, (_, i) => i + 1);
  const cell = "flex h-10 min-w-10 items-center justify-center rounded-lg px-3 text-sm font-medium";
  return (
    <nav aria-label="Pagination" className="mt-10 flex flex-wrap items-center justify-center gap-1.5">
      {page > 1 && <Link href={hrefFor(page - 1)} className={`${cell} border border-line hover:border-navy`}>Previous</Link>}
      {nums.map((n) => (
        <Link
          key={n}
          href={hrefFor(n)}
          aria-current={n === page ? "page" : undefined}
          className={`${cell} ${n === page ? "bg-navy text-white" : "border border-line text-ink hover:border-navy"}`}
        >
          {n}
        </Link>
      ))}
      {page < pages && <Link href={hrefFor(page + 1)} className={`${cell} border border-line hover:border-navy`}>Next</Link>}
    </nav>
  );
}
