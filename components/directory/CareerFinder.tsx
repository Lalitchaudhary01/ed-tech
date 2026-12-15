"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, BookOpen } from "lucide-react";
import { formatDuration } from "@/lib/data/categories";
import { FINDER_GOALS, FINDER_STAGES, getFinderMatches, type FinderStage } from "@/lib/recommendations";
import { useEnquiry } from "@/components/forms/EnquiryProvider";
import CompareToggleButton from "./CompareToggleButton";

export default function CareerFinder() {
  const [stage, setStage] = useState<FinderStage>("school");
  const [goalId, setGoalId] = useState<string>(FINDER_GOALS.school[0].id);
  const { open } = useEnquiry();

  const goals = FINDER_GOALS[stage];
  const selectedGoal = goals.find((g) => g.id === goalId) ?? goals[0];
  const matches = getFinderMatches(stage, selectedGoal.id, 3);
  const stageLabel = FINDER_STAGES.find((s) => s.id === stage)?.label ?? "";

  const handleStageChange = (nextStage: FinderStage) => {
    setStage(nextStage);
    setGoalId(FINDER_GOALS[nextStage][0].id);
  };

  return (
    <div className="rounded-2xl border border-line bg-white p-6 shadow-[0_18px_40px_-24px_rgba(23,59,91,0.22)] md:p-8">
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-deep">
              Interactive starting point
            </p>
            <h2 className="mt-1.5 text-2xl font-semibold">Where are you starting from?</h2>
            <p className="mt-1 text-sm text-slate">Select your current stage and goal for sample pathways.</p>
          </div>

          <fieldset>
            <legend className="mb-2 text-sm font-semibold text-navy">1. Your stage</legend>
            <div className="grid gap-2">
              {FINDER_STAGES.map((s) => {
                const active = stage === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleStageChange(s.id)}
                    className={`rounded-xl border px-4 py-3 text-left transition-colors ${
                      active
                        ? "border-navy bg-navy text-white"
                        : "border-line bg-white text-ink hover:border-navy"
                    }`}
                  >
                    <span className="block text-[15px] font-semibold">{s.label}</span>
                    <span className={`block text-xs ${active ? "text-white/80" : "text-slate"}`}>
                      {s.hint}
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-2 text-sm font-semibold text-navy">2. Your goal</legend>
            <div className="grid gap-2">
              {goals.map((g) => {
                const active = selectedGoal.id === g.id;
                return (
                  <button
                    key={g.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setGoalId(g.id)}
                    className={`rounded-xl border px-4 py-2.5 text-left text-sm font-medium transition-colors ${
                      active
                        ? "border-emerald-deep bg-emerald-tint text-emerald-deep"
                        : "border-line bg-mist/60 text-ink hover:border-navy"
                    }`}
                  >
                    {g.label}
                  </button>
                );
              })}
            </div>
          </fieldset>
        </div>

        <div className="flex flex-col rounded-xl bg-mist p-5 md:p-6 lg:col-span-7" aria-live="polite">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-lg font-semibold text-navy">{selectedGoal.label}</h3>
            <Link href={selectedGoal.coursesHref} className="text-sm font-semibold text-emerald-deep hover:text-navy">
              Browse all matching →
            </Link>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-slate">{selectedGoal.description}</p>

          <div className="mt-5 space-y-3">
            {matches.map((c) => (
              <div key={c.slug} className="flex flex-col gap-3 rounded-xl border border-line bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <Link href={`/courses/${c.slug}`} className="text-[16px] font-semibold text-navy hover:text-emerald-deep">
                    {c.title}
                  </Link>
                  <p className="mt-0.5 text-xs text-slate">
                    {c.level} · {formatDuration(c.months)} · {c.modes.join(", ")}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <CompareToggleButton kind="course" slug={c.slug} label={c.title} />
                  <Link href={`/courses/${c.slug}`} className="inline-flex min-h-8 items-center gap-1 px-2 text-xs font-semibold text-emerald-deep hover:text-navy">
                    View <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-auto pt-5">
            <Link
              href={selectedGoal.guideHref}
              className="mb-4 flex items-center justify-between rounded-lg border border-line bg-white px-4 py-3 text-sm font-medium text-navy hover:border-navy"
            >
              <span className="flex items-center gap-2">
                <BookOpen size={15} className="text-emerald-deep" aria-hidden="true" />
                Guide: {selectedGoal.guideLabel}
              </span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={() => open(`${stageLabel} — ${selectedGoal.label}`)}
              className="btn btn-primary w-full"
            >
              Discuss these options with a counsellor
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
