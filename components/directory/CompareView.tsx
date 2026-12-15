"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Check, Plus, Scale, Share2, X } from "lucide-react";
import { disciplines, formatDuration } from "@/lib/data/categories";
import { courses, getCourse, type Course } from "@/lib/data/courses";
import { getUniversity, universities, type University } from "@/lib/data/universities";
import { trackEvent } from "@/lib/analytics";
import { PartnerBadge, Pill } from "@/components/ui";
import EnquiryButton from "@/components/forms/EnquiryButton";
import { MAX_COMPARE_ITEMS, useCompare } from "./CompareContext";
import FormatComparisonTable from "./FormatComparisonTable";

type Tab = "courses" | "universities";

export default function CompareView() {
  const sp = useSearchParams();
  const router = useRouter();
  const {
    courseSlugs,
    universitySlugs,
    setCourseSlugs,
    setUniversitySlugs,
    toggleCourse,
    toggleUniversity,
    clearCourses,
    clearUniversities,
  } = useCompare();

  const tabParam = sp.get("tab");
  const tab: Tab = tabParam === "universities" ? "universities" : tabParam === "courses" ? "courses" : courseSlugs.length === 0 && universitySlugs.length > 0 ? "universities" : "courses";

  const hydratedFromUrlRef = useRef(false);
  const [highlightDiff, setHighlightDiff] = useState(true);
  const [copied, setCopied] = useState(false);

  // Hydrate once from URL query params if shared via link
  useEffect(() => {
    if (hydratedFromUrlRef.current) return;
    hydratedFromUrlRef.current = true;
    const cParam = sp.get("courses");
    const uParam = sp.get("universities");
    if (cParam) {
      const valid = cParam.split(",").filter((s) => Boolean(getCourse(s)));
      if (valid.length > 0) setCourseSlugs(valid);
    }
    if (uParam) {
      const valid = uParam.split(",").filter((s) => Boolean(getUniversity(s)));
      if (valid.length > 0) setUniversitySlugs(valid);
    }
  }, [sp, setCourseSlugs, setUniversitySlugs]);

  const setTab = (next: Tab) => {
    const p = new URLSearchParams(sp.toString());
    p.delete("courses");
    p.delete("universities");
    p.set("tab", next);
    router.replace(`/compare?${p.toString()}`, { scroll: false });
  };

  const selectedCourses = courseSlugs.map(getCourse).filter((c): c is Course => Boolean(c));
  const selectedUniversities = universitySlugs.map(getUniversity).filter((u): u is University => Boolean(u));

  const unselectedCourses = courses.filter((c) => !courseSlugs.includes(c.slug));
  const unselectedUniversities = universities.filter((u) => !universitySlugs.includes(u.slug));

  const noteSummary =
    tab === "courses" && selectedCourses.length > 0
      ? `Comparing courses: ${selectedCourses.map((c) => c.title).join(", ")}`
      : tab === "universities" && selectedUniversities.length > 0
        ? `Comparing universities: ${selectedUniversities.map((u) => u.name).join(", ")}`
        : "Help me compare my shortlisted courses and universities";

  const hasSelection =
    (tab === "courses" && selectedCourses.length > 0) ||
    (tab === "universities" && selectedUniversities.length > 0);
  const activeCount = tab === "courses" ? selectedCourses.length : selectedUniversities.length;

  const handleCopyShareLink = async () => {
    const sharePath =
      tab === "courses"
        ? `/compare?tab=courses&courses=${selectedCourses.map((c) => c.slug).join(",")}`
        : `/compare?tab=universities&universities=${selectedUniversities.map((u) => u.slug).join(",")}`;
    try {
      await navigator.clipboard.writeText(`${window.location.origin}${sharePath}`);
      setCopied(true);
      trackEvent("compare_action", { action: "share", type: tab, count: activeCount });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      router.replace(sharePath, { scroll: false });
    }
  };

  return (
    <div className="wrap space-y-16 py-10 md:py-14">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
          <div className="inline-flex rounded-xl bg-mist p-1" role="tablist" aria-label="Comparison type">
            <button
              type="button"
              role="tab"
              aria-selected={tab === "courses"}
              onClick={() => setTab("courses")}
              className={`min-h-10 rounded-lg px-4 text-sm font-semibold transition-colors ${
                tab === "courses" ? "bg-white text-navy shadow-sm" : "text-slate hover:text-navy"
              }`}
            >
              Courses ({selectedCourses.length}/{MAX_COMPARE_ITEMS})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "universities"}
              onClick={() => setTab("universities")}
              className={`min-h-10 rounded-lg px-4 text-sm font-semibold transition-colors ${
                tab === "universities" ? "bg-white text-navy shadow-sm" : "text-slate hover:text-navy"
              }`}
            >
              Universities ({selectedUniversities.length}/{MAX_COMPARE_ITEMS})
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {activeCount > 1 && (
              <label className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-lg border border-line bg-white px-3 text-xs font-medium text-navy">
                <input
                  type="checkbox"
                  checked={highlightDiff}
                  onChange={(e) => setHighlightDiff(e.target.checked)}
                  className="accent-navy"
                />
                Highlight differences
              </label>
            )}
            {hasSelection && (
              <>
                <button
                  type="button"
                  onClick={handleCopyShareLink}
                  className="btn btn-secondary !min-h-10 !px-3.5 text-xs"
                >
                  {copied ? <Check size={14} aria-hidden="true" /> : <Share2 size={14} aria-hidden="true" />}
                  {copied ? "Link copied" : "Share link"}
                </button>
                <button
                  type="button"
                  onClick={tab === "courses" ? clearCourses : clearUniversities}
                  className="text-sm font-medium text-slate hover:text-navy"
                >
                  Clear selection
                </button>
              </>
            )}
            <EnquiryButton className="btn btn-primary" note={noteSummary}>
              Discuss with a counsellor
            </EnquiryButton>
          </div>
        </div>

        {/* Add selector */}
        <div className="mt-6 flex flex-col gap-3 rounded-xl border border-line bg-mist/60 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5 text-sm text-ink">
            <Plus size={16} className="text-emerald-deep" aria-hidden="true" />
            <span>
              {tab === "courses"
                ? `Add up to ${MAX_COMPARE_ITEMS} courses to compare side by side.`
                : `Add up to ${MAX_COMPARE_ITEMS} institutions to compare side by side.`}
            </span>
          </div>
          {tab === "courses" ? (
            <div className="flex items-center gap-2">
              <label htmlFor="add-course-compare" className="sr-only">Add course to compare</label>
              <select
                id="add-course-compare"
                value=""
                disabled={selectedCourses.length >= MAX_COMPARE_ITEMS}
                onChange={(e) => {
                  if (e.target.value) toggleCourse(e.target.value);
                }}
                className="field-input !min-h-10 sm:w-72"
              >
                <option value="">
                  {selectedCourses.length >= MAX_COMPARE_ITEMS ? "Maximum 3 courses selected" : "Add a course…"}
                </option>
                {unselectedCourses.map((c) => (
                  <option key={c.slug} value={c.slug}>{c.title}</option>
                ))}
              </select>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <label htmlFor="add-uni-compare" className="sr-only">Add university to compare</label>
              <select
                id="add-uni-compare"
                value=""
                disabled={selectedUniversities.length >= MAX_COMPARE_ITEMS}
                onChange={(e) => {
                  if (e.target.value) toggleUniversity(e.target.value);
                }}
                className="field-input !min-h-10 sm:w-72"
              >
                <option value="">
                  {selectedUniversities.length >= MAX_COMPARE_ITEMS ? "Maximum 3 universities selected" : "Add an institution…"}
                </option>
                {unselectedUniversities.map((u) => (
                  <option key={u.slug} value={u.slug}>{u.name}</option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* Comparison Grid */}
        {tab === "courses" ? (
          selectedCourses.length === 0 ? (
            <EmptyCompareState
              title="No courses selected yet"
              description="Pick courses from the dropdown above, or browse the directory and tap Compare on any course card."
              browseHref="/courses"
              browseLabel="Browse courses"
              onLoadSample={() => setCourseSlugs(["mba-general-management", "online-mba", "executive-mba"])}
              sampleLabel="Load sample MBA comparison"
            />
          ) : (
            <CourseComparisonTable
              coursesList={selectedCourses}
              highlightDiff={highlightDiff}
              onRemove={toggleCourse}
            />
          )
        ) : selectedUniversities.length === 0 ? (
          <EmptyCompareState
            title="No institutions selected yet"
            description="Pick institutions from the dropdown above, or browse the directory and tap Compare on any university card."
            browseHref="/universities"
            browseLabel="Browse universities"
            onLoadSample={() =>
              setUniversitySlugs([
                "aravali-institute-of-management",
                "deccan-online-university",
                "kaveri-state-university",
              ])
            }
            sampleLabel="Load sample institution comparison"
          />
        ) : (
          <UniversityComparisonTable
            uniList={selectedUniversities}
            highlightDiff={highlightDiff}
            onRemove={toggleUniversity}
          />
        )}
      </div>

      <section aria-labelledby="format-compare-h" className="border-t border-line pt-14">
        <div className="mb-8">
          <h2 id="format-compare-h" className="text-[28px] font-semibold md:text-[34px]">
            Full-time On-campus vs. Online vs. Weekend: how formats compare
          </h2>
          <p className="mt-2 max-w-[60ch] text-[16px] text-slate">
            Understanding format trade-offs before shortlisting saves time, relocation costs, and career disruption.
          </p>
        </div>
        <FormatComparisonTable />
      </section>
    </div>
  );
}

function EmptyCompareState({
  title,
  description,
  browseHref,
  browseLabel,
  onLoadSample,
  sampleLabel,
}: {
  title: string;
  description: string;
  browseHref: string;
  browseLabel: string;
  onLoadSample: () => void;
  sampleLabel: string;
}) {
  return (
    <div className="mt-8 rounded-2xl border border-dashed border-slate/40 px-6 py-14 text-center">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-mist text-navy">
        <Scale size={22} aria-hidden="true" />
      </div>
      <h2 className="text-xl font-semibold">{title}</h2>
      <p className="mx-auto mt-2 max-w-[48ch] text-[15px] text-slate">{description}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <button type="button" onClick={onLoadSample} className="btn btn-primary">
          {sampleLabel}
        </button>
        <Link href={browseHref} className="btn btn-secondary">
          {browseLabel}
        </Link>
      </div>
    </div>
  );
}

function CourseComparisonTable({
  coursesList,
  highlightDiff,
  onRemove,
}: {
  coursesList: Course[];
  highlightDiff: boolean;
  onRemove: (slug: string) => void;
}) {
  const rows: Array<{
    label: string;
    valueKey: (c: Course) => string;
    render: (c: Course) => React.ReactNode;
  }> = [
    { label: "Level", valueKey: (c) => c.level, render: (c) => <Pill tone="green">{c.level}</Pill> },
    {
      label: "Discipline",
      valueKey: (c) => c.discipline,
      render: (c) => disciplines.find((d) => d.slug === c.discipline)?.name ?? c.discipline,
    },
    {
      label: "Duration",
      valueKey: (c) => String(c.months),
      render: (c) => <span className="tabular-nums">{formatDuration(c.months)}</span>,
    },
    { label: "Study modes", valueKey: (c) => c.modes.join(","), render: (c) => c.modes.join(", ") },
    { label: "Typical eligibility", valueKey: (c) => c.eligibility, render: (c) => c.eligibility },
    {
      label: "Entrance exams",
      valueKey: (c) => c.entranceExams?.join(",") ?? "",
      render: (c) =>
        c.entranceExams?.length ? c.entranceExams.join(", ") : "Varies by institution (counsellor confirms)",
    },
    {
      label: "Specialisations",
      valueKey: (c) => c.specialisations?.join(",") ?? "",
      render: (c) => (c.specialisations?.length ? c.specialisations.join(", ") : "General / institution-specific"),
    },
    {
      label: "Schedule format",
      valueKey: (c) => c.scheduleNote ?? "",
      render: (c) => c.scheduleNote ?? "Confirmed per institution",
    },
    {
      label: "Verified fee",
      valueKey: (c) => c.fee?.label ?? "unverified",
      render: (c) =>
        c.fee ? (
          <span>{c.fee.label} <span className="text-xs text-slate">({c.fee.verifiedOn})</span></span>
        ) : (
          <span className="text-slate">Not verified yet</span>
        ),
    },
    {
      label: "Listed institutions",
      valueKey: (c) => c.universities.join(","),
      render: (c) => {
        const names = c.universities.map((s) => getUniversity(s)?.name).filter(Boolean);
        return names.length ? names.join(", ") : "Confirmed on call";
      },
    },
  ];

  const isDiff = (r: (typeof rows)[number]) =>
    highlightDiff && coursesList.length > 1 && new Set(coursesList.map(r.valueKey)).size > 1;

  return (
    <div className="mt-8">
      <div className="hidden overflow-x-auto rounded-2xl border border-line bg-white md:block">
        <table className="w-full min-w-[680px] text-left text-[15px]">
          <caption className="sr-only">Side-by-side comparison of selected courses</caption>
          <thead className="border-b border-line bg-mist">
            <tr>
              <th className="w-44 px-5 py-4 text-sm font-semibold text-slate">Parameter</th>
              {coursesList.map((c) => (
                <th key={c.slug} className="px-5 py-4 align-top">
                  <div className="flex items-start justify-between gap-2">
                    <Link href={`/courses/${c.slug}`} className="text-base font-semibold text-navy hover:text-emerald-deep">
                      {c.title}
                    </Link>
                    <button
                      type="button"
                      aria-label={`Remove ${c.title}`}
                      onClick={() => onRemove(c.slug)}
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-slate hover:bg-white hover:text-navy"
                    >
                      <X size={15} aria-hidden="true" />
                    </button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map((r) => {
              const differs = isDiff(r);
              return (
                <tr key={r.label} className={differs ? "bg-amber-50/40" : undefined}>
                  <th scope="row" className="px-5 py-4 align-top text-sm font-semibold text-navy">
                    <span>{r.label}</span>
                    {differs && (
                      <span className="mt-1 inline-block rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-900">
                        Differs
                      </span>
                    )}
                  </th>
                  {coursesList.map((c) => (
                    <td key={c.slug} className="px-5 py-4 align-top text-ink/90">{r.render(c)}</td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile stacked comparison cards */}
      <div className="space-y-4 md:hidden">
        {coursesList.map((c) => (
          <article key={c.slug} className="rounded-2xl border border-line bg-white p-5">
            <div className="flex items-start justify-between gap-3 border-b border-line pb-3">
              <Link href={`/courses/${c.slug}`} className="text-lg font-semibold text-navy hover:text-emerald-deep">
                {c.title}
              </Link>
              <button
                type="button"
                aria-label={`Remove ${c.title}`}
                onClick={() => onRemove(c.slug)}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-mist text-slate hover:text-navy"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>
            <dl className="mt-3 divide-y divide-line/60 text-sm">
              {rows.map((r) => {
                const differs = isDiff(r);
                return (
                  <div key={r.label} className={`py-2.5 ${differs ? "rounded bg-amber-50/50 px-2" : ""}`}>
                    <dt className="flex items-center justify-between gap-2 text-xs font-semibold text-slate">
                      <span>{r.label}</span>
                      {differs && <span className="text-[10px] uppercase tracking-wide text-amber-900">Differs</span>}
                    </dt>
                    <dd className="mt-1 text-ink">{r.render(c)}</dd>
                  </div>
                );
              })}
            </dl>
          </article>
        ))}
      </div>
    </div>
  );
}

function UniversityComparisonTable({
  uniList,
  highlightDiff,
  onRemove,
}: {
  uniList: University[];
  highlightDiff: boolean;
  onRemove: (slug: string) => void;
}) {
  const rows: Array<{
    label: string;
    valueKey: (u: University) => string;
    render: (u: University) => React.ReactNode;
  }> = [
    { label: "Partnership status", valueKey: (u) => String(u.partner), render: (u) => <PartnerBadge u={u} /> },
    { label: "Institution type", valueKey: (u) => u.type, render: (u) => u.type },
    { label: "Location", valueKey: (u) => `${u.city}, ${u.state}`, render: (u) => `${u.city}, ${u.state}` },
    { label: "Study modes", valueKey: (u) => u.modes.join(","), render: (u) => u.modes.join(", ") },
    {
      label: "Established",
      valueKey: (u) => String(u.establishedYear ?? "unverified"),
      render: (u) => (u.establishedYear ? String(u.establishedYear) : <span className="text-slate">Not verified</span>),
    },
    {
      label: "Programmes listed",
      valueKey: (u) => courses.filter((c) => c.universities.includes(u.slug)).map((c) => c.slug).join(","),
      render: (u) => {
        const list = courses.filter((c) => c.universities.includes(u.slug));
        return list.length ? list.map((c) => c.title).join(", ") : "None listed";
      },
    },
    {
      label: "Approvals & recognition",
      valueKey: (u) => u.accreditations?.map((a) => `${a.body}:${a.status}`).join(";") ?? "pending",
      render: (u) =>
        u.accreditations?.length
          ? u.accreditations.map((a) => `${a.body}: ${a.status}`).join("; ")
          : "Pending verification (we never display unverified claims)",
    },
    {
      label: "Fee verification",
      valueKey: (u) => u.verifiedOn ?? "unverified",
      render: (u) =>
        u.verifiedOn ? `Verified on ${u.verifiedOn}` : "Not verified yet (shared on counsellor call)",
    },
    { label: "Application process", valueKey: (u) => u.applicationNote, render: (u) => u.applicationNote },
  ];

  const isDiff = (r: (typeof rows)[number]) =>
    highlightDiff && uniList.length > 1 && new Set(uniList.map(r.valueKey)).size > 1;

  return (
    <div className="mt-8">
      <div className="hidden overflow-x-auto rounded-2xl border border-line bg-white md:block">
        <table className="w-full min-w-[680px] text-left text-[15px]">
          <caption className="sr-only">Side-by-side comparison of selected institutions</caption>
          <thead className="border-b border-line bg-mist">
            <tr>
              <th className="w-44 px-5 py-4 text-sm font-semibold text-slate">Parameter</th>
              {uniList.map((u) => (
                <th key={u.slug} className="px-5 py-4 align-top">
                  <div className="flex items-start justify-between gap-2">
                    <Link href={`/universities/${u.slug}`} className="text-base font-semibold text-navy hover:text-emerald-deep">
                      {u.name}
                    </Link>
                    <button
                      type="button"
                      aria-label={`Remove ${u.name}`}
                      onClick={() => onRemove(u.slug)}
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-slate hover:bg-white hover:text-navy"
                    >
                      <X size={15} aria-hidden="true" />
                    </button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map((r) => {
              const differs = isDiff(r);
              return (
                <tr key={r.label} className={differs ? "bg-amber-50/40" : undefined}>
                  <th scope="row" className="px-5 py-4 align-top text-sm font-semibold text-navy">
                    <span>{r.label}</span>
                    {differs && (
                      <span className="mt-1 inline-block rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-900">
                        Differs
                      </span>
                    )}
                  </th>
                  {uniList.map((u) => (
                    <td key={u.slug} className="px-5 py-4 align-top text-ink/90">{r.render(u)}</td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile stacked comparison cards */}
      <div className="space-y-4 md:hidden">
        {uniList.map((u) => (
          <article key={u.slug} className="rounded-2xl border border-line bg-white p-5">
            <div className="flex items-start justify-between gap-3 border-b border-line pb-3">
              <Link href={`/universities/${u.slug}`} className="text-lg font-semibold text-navy hover:text-emerald-deep">
                {u.name}
              </Link>
              <button
                type="button"
                aria-label={`Remove ${u.name}`}
                onClick={() => onRemove(u.slug)}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-mist text-slate hover:text-navy"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>
            <dl className="mt-3 divide-y divide-line/60 text-sm">
              {rows.map((r) => {
                const differs = isDiff(r);
                return (
                  <div key={r.label} className={`py-2.5 ${differs ? "rounded bg-amber-50/50 px-2" : ""}`}>
                    <dt className="flex items-center justify-between gap-2 text-xs font-semibold text-slate">
                      <span>{r.label}</span>
                      {differs && <span className="text-[10px] uppercase tracking-wide text-amber-900">Differs</span>}
                    </dt>
                    <dd className="mt-1 text-ink">{r.render(u)}</dd>
                  </div>
                );
              })}
            </dl>
          </article>
        ))}
      </div>
    </div>
  );
}
