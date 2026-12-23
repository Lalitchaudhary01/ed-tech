import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Building2, Clock, Globe, MapPin } from "lucide-react";
import type { Course } from "@/lib/data/courses";
import { disciplines, formatDuration } from "@/lib/data/categories";
import { getUniversity, type University } from "@/lib/data/universities";
import { courses as allCourses } from "@/lib/data/courses";
import CompareToggleButton from "@/components/directory/CompareToggleButton";
import WhatsAppEnquiryButton from "@/components/forms/WhatsAppEnquiryButton";

export function SectionHead({
  title,
  intro,
  eyebrow,
  action,
}: {
  title: string;
  intro?: string;
  eyebrow?: string;
  action?: { label: string; href: string };
}) {
  return (
    <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        {eyebrow && (
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-emerald">
            {eyebrow}
          </p>
        )}
        <h2 className="max-w-[24ch] text-[28px] font-bold leading-[1.15] md:text-[36px]">{title}</h2>
        {intro && <p className="mt-3 max-w-[60ch] text-[17px] leading-relaxed text-slate">{intro}</p>}
      </div>
      {action && (
        <Link href={action.href} className="btn btn-text shrink-0 gap-1.5 text-[15px]">
          {action.label} <ArrowRight size={16} aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}

export function PageHero({
  title,
  intro,
  eyebrow,
  children,
  tone = "mist",
}: {
  title: string;
  intro?: string;
  eyebrow?: string;
  children?: React.ReactNode;
  tone?: "mist" | "white" | "navy";
}) {
  const isNavy = tone === "navy";
  const bg = isNavy ? "bg-navy text-white" : tone === "mist" ? "border-b border-line bg-mist" : "border-b border-line bg-white";
  return (
    <section className={bg}>
      <div className="wrap py-14 md:py-20">
        {eyebrow && (
          <p className={`mb-3 text-xs font-semibold uppercase tracking-[0.12em] ${isNavy ? "text-gold" : "text-emerald"}`}>
            {eyebrow}
          </p>
        )}
        <h1 className={`max-w-[20ch] text-[34px] font-bold leading-[1.08] md:text-[50px] ${isNavy ? "!text-white" : ""}`}>
          {title}
        </h1>
        {intro && (
          <p className={`mt-5 max-w-[60ch] text-[17.5px] leading-relaxed ${isNavy ? "text-white/80" : "text-slate"}`}>
            {intro}
          </p>
        )}
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  );
}

export function DemoNotice({ children }: { children?: React.ReactNode }) {
  return (
    <p className="rounded-xl border border-line bg-white px-4 py-3 text-[13px] leading-relaxed text-slate">
      <span className="font-semibold text-navy">Transparency notice.</span>{" "}
      {children ??
        "Verified public profiles display facts sourced from official university websites. Entries labelled 'Demo placeholder' are development records only — fees, rankings and partner badges appear strictly once verified."}
    </p>
  );
}

export function Pill({ children, tone = "neutral" }: { children: React.ReactNode; tone?: "neutral" | "green" | "navy" | "amber" }) {
  const t = {
    neutral: "bg-mist text-ink/85 border border-line/70",
    green: "bg-emerald-tint text-emerald-deep",
    navy: "bg-navy text-white",
    amber: "bg-gold-tint text-[var(--color-amber-ink)] border border-gold/40",
  }[tone];
  return <span className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium ${t}`}>{children}</span>;
}

export function CourseCard({ c }: { c: Course }) {
  const unis = c.universities.map((s) => getUniversity(s)).filter(Boolean) as University[];
  const discName = disciplines.find((d) => d.slug === c.discipline)?.name;
  const countryLabel = "India";

  return (
    <article className="card-surface group relative flex flex-col p-5">
      <div className="flex flex-wrap items-center gap-1.5">
        <Pill tone="green">{c.level}</Pill>
        {c.modes.map((m) => (
          <Pill key={m}>{m}</Pill>
        ))}
      </div>
      <h3 className="mt-4 text-[18px] font-bold leading-snug">
        <Link href={`/courses/${c.slug}`} className="after:absolute after:inset-0 after:content-[''] focus-visible:after:rounded-2xl">
          {c.title}
        </Link>
      </h3>
      <p className="mt-1 text-xs font-medium text-slate">
        {discName ? `${discName} · ` : ""}
        {countryLabel}
        {unis[0] ? ` · ${unis[0].name}${unis.length > 1 ? ` +${unis.length - 1} more` : ""}` : ""}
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
        <div className="ml-auto flex flex-wrap items-center justify-end gap-2">
          <CompareToggleButton kind="course" slug={c.slug} label={c.title} />
          <WhatsAppEnquiryButton
            kind="course"
            courseName={c.title}
            country={countryLabel}
            studyMode={c.modes.join(", ")}
            location="course_card"
            iconSize={13}
            className="relative z-10 inline-flex min-h-8 items-center gap-1 rounded-lg bg-[#128C7E] px-2.5 py-1 text-xs font-semibold text-white transition-colors hover:bg-[#0f766a]"
          >
            WhatsApp
          </WhatsAppEnquiryButton>
          <span className="inline-flex items-center gap-1 font-semibold text-navy">
            View Details <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </article>
  );
}

export function PartnerBadge({ u }: { u: University }) {
  if (u.demo) {
    return <Pill tone="amber">Demo placeholder</Pill>;
  }
  return u.partner ? (
    <Pill tone="green">
      <BadgeCheck size={13} aria-hidden="true" /> Official Partner
    </Pill>
  ) : (
    <Pill tone="green">Verified public listing</Pill>
  );
}

export function UniversityMonogram({ u }: { u: University }) {
  if (u.logoUrl) {
    return (
      <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-line bg-white p-1.5">
        <Image src={u.logoUrl} alt={`${u.name} logo`} width={40} height={40} className="h-full w-full object-contain" />
      </div>
    );
  }
  const initials = u.name
    .split(/\s+/)
    .filter((w) => w.length > 2 && !/^(of|and|the|for|\(Placeholder\))$/i.test(w))
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
  return (
    <div
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-mist text-xs font-bold text-navy"
      aria-hidden="true"
    >
      {initials || <Building2 size={18} />}
    </div>
  );
}

export function UniversityCard({ u }: { u: University }) {
  const progs = allCourses.filter((c) => c.universities.includes(u.slug));
  const degreeLevels = Array.from(new Set(progs.map((c) => c.level))).slice(0, 3);
  const locationText = u.country === "India" ? `${u.city}, ${u.state}, India` : `${u.city}, ${u.country}`;

  return (
    <article className="card-surface group relative flex flex-col p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <UniversityMonogram u={u} />
          <div>
            <PartnerBadge u={u} />
            <p className="mt-1 text-xs text-slate">{u.type}</p>
          </div>
        </div>
        <CompareToggleButton kind="university" slug={u.slug} label={u.name} />
      </div>

      <h3 className="mt-4 text-[18px] font-bold leading-snug">
        <Link href={`/universities/${u.slug}`} className="after:absolute after:inset-0 after:content-[''] focus-visible:after:rounded-2xl">
          {u.name}
        </Link>
      </h3>

      <p className="mt-1.5 flex items-center gap-1.5 text-sm text-slate">
        <MapPin size={14} className="shrink-0" aria-hidden="true" />
        {locationText}
      </p>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {u.modes.map((m) => (
          <Pill key={m}>{m}</Pill>
        ))}
        {degreeLevels.map((lvl) => (
          <Pill key={lvl} tone="green">{lvl}</Pill>
        ))}
      </div>

      <p className="mt-3 line-clamp-2 text-[14px] leading-relaxed text-ink/80">{u.overview}</p>

      <dl className="mt-4 grid grid-cols-2 gap-2 rounded-xl bg-mist/80 p-3 text-xs">
        <div>
          <dt className="text-slate">Available programmes</dt>
          <dd className="mt-0.5 font-semibold text-navy">
            {progs.length > 0
              ? `${progs.length} (${progs.slice(0, 2).map((p) => p.title.split("(")[0]?.trim()).join(", ")})`
              : "Listed on enquiry"}
          </dd>
        </div>
        <div>
          <dt className="text-slate">Tuition fees</dt>
          <dd className="mt-0.5 font-semibold text-navy">
            {u.tuitionSummary ?? "Verified on enquiry"}
          </dd>
        </div>
        <div className="col-span-2 flex items-center gap-1.5 pt-1 text-slate">
          <Globe size={12} aria-hidden="true" />
          <span>{u.websiteUrl ? u.websiteUrl.replace(/^https?:\/\//, "") : "Official website added on verification"}</span>
        </div>
      </dl>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4 text-sm">
        <span className="inline-flex items-center gap-1 font-semibold text-navy">
          View University <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
        <WhatsAppEnquiryButton
          kind="university"
          universityName={u.name}
          country={u.country}
          courseName={progs[0]?.title}
          location="university_card"
          iconSize={14}
          className="relative z-10 inline-flex min-h-8 items-center gap-1.5 rounded-lg bg-[#128C7E] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#0f766a]"
        >
          Enquire on WhatsApp
        </WhatsAppEnquiryButton>
      </div>
    </article>
  );
}

export function Pagination({ page, pages, hrefFor }: { page: number; pages: number; hrefFor: (p: number) => string }) {
  if (pages <= 1) return null;
  const nums: Array<number | "ellipsis"> = [];
  for (let i = 1; i <= pages; i++) {
    if (i === 1 || i === pages || Math.abs(i - page) <= 2) {
      nums.push(i);
    } else if (nums[nums.length - 1] !== "ellipsis") {
      nums.push("ellipsis");
    }
  }
  const cell = "flex h-10 min-w-10 items-center justify-center rounded-xl px-3 text-sm font-medium";
  return (
    <nav aria-label="Pagination" className="mt-10 flex flex-wrap items-center justify-center gap-1.5">
      {page > 1 && <Link href={hrefFor(page - 1)} className={`${cell} border border-line hover:border-navy`}>Previous</Link>}
      {nums.map((n, idx) =>
        n === "ellipsis" ? (
          <span key={`e-${idx}`} className="px-2 text-sm text-slate" aria-hidden="true">…</span>
        ) : (
          <Link
            key={n}
            href={hrefFor(n)}
            aria-current={n === page ? "page" : undefined}
            className={`${cell} ${n === page ? "bg-navy text-white" : "border border-line text-ink hover:border-navy"}`}
          >
            {n}
          </Link>
        ),
      )}
      {page < pages && <Link href={hrefFor(page + 1)} className={`${cell} border border-line hover:border-navy`}>Next</Link>}
    </nav>
  );
}
