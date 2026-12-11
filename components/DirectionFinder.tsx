"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { useEnquiry } from "./EnquiryProvider";

type Who = "school" | "graduate" | "working";

const whoOptions: { id: Who; label: string }[] = [
  { id: "school", label: "In Class 10 or 12" },
  { id: "graduate", label: "Graduate or final-year" },
  { id: "working", label: "Working professional" },
];

const goals: Record<Who, { label: string; links: { label: string; href: string }[] }[]> = {
  school: [
    { label: "Choose a degree", links: [{ label: "Undergraduate courses", href: "/courses?level=Undergraduate" }, { label: "Student guidance", href: "/students" }] },
    { label: "Compare colleges", links: [{ label: "University directory", href: "/universities" }, { label: "How we shortlist", href: "/students#shortlisting" }] },
    { label: "Understand eligibility and fees", links: [{ label: "Reading a fee page", href: "/resources/understanding-course-fees" }, { label: "Admission support", href: "/students#admission" }] },
  ],
  graduate: [
    { label: "Pick a postgraduate programme", links: [{ label: "Postgraduate courses", href: "/courses?level=Postgraduate" }, { label: "MBA options", href: "/courses?q=MBA" }] },
    { label: "Switch to a new field", links: [{ label: "IT and computer applications", href: "/courses?discipline=it-computer-applications" }, { label: "Switching careers", href: "/resources/career-switch-without-starting-over" }] },
    { label: "Study online or by distance", links: [{ label: "Online programmes", href: "/courses?mode=Online" }, { label: "Distance programmes", href: "/courses?mode=Distance" }] },
  ],
  working: [
    { label: "Move into leadership", links: [{ label: "MBA or Executive MBA", href: "/resources/mba-or-executive-mba" }, { label: "Executive programmes", href: "/courses?level=Executive%20programme" }] },
    { label: "Study while working", links: [{ label: "Online programmes", href: "/courses?mode=Online" }, { label: "Online degree checklist", href: "/resources/online-degree-checklist" }] },
    { label: "Change careers", links: [{ label: "Certifications", href: "/courses?discipline=professional-programmes" }, { label: "Professional guidance", href: "/working-professionals" }] },
  ],
};

export default function DirectionFinder() {
  const [who, setWho] = useState<Who | null>(null);
  const [goal, setGoal] = useState<number | null>(null);
  const { open } = useEnquiry();
  const pick = who ? goals[who][goal ?? -1] : undefined;

  const btn = (active: boolean) =>
    `flex min-h-12 w-full items-center justify-between rounded-lg border px-4 text-left text-[15px] font-medium transition-colors ${
      active ? "border-navy bg-navy text-white" : "border-line bg-white text-ink hover:border-navy"
    }`;

  return (
    <div className="rounded-2xl border border-line bg-white p-6 shadow-[0_24px_48px_-28px_rgba(23,59,91,0.35)] md:p-7">
      <h2 className="text-lg font-semibold">Find a starting point</h2>
      <p className="mt-1 text-sm text-slate">Two quick taps. No sign-up.</p>

      <fieldset className="mt-5">
        <legend className="mb-2 text-sm font-medium">I am</legend>
        <div className="grid gap-2">
          {whoOptions.map((o) => (
            <button key={o.id} type="button" aria-pressed={who === o.id} className={btn(who === o.id)} onClick={() => { setWho(o.id); setGoal(null); }}>
              {o.label}
            </button>
          ))}
        </div>
      </fieldset>

      {who && (
        <fieldset className="mt-5">
          <legend className="mb-2 text-sm font-medium">I want to</legend>
          <div className="grid gap-2">
            {goals[who].map((g, i) => (
              <button key={g.label} type="button" aria-pressed={goal === i} className={btn(goal === i)} onClick={() => setGoal(i)}>
                {g.label}
              </button>
            ))}
          </div>
        </fieldset>
      )}

      {pick && (
        <div className="mt-6 border-t border-line pt-5" aria-live="polite">
          <p className="text-sm font-medium">Start here</p>
          <ul className="mt-2 space-y-1">
            {pick.links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="flex min-h-10 items-center justify-between rounded-md text-[15px] font-medium text-emerald-deep hover:text-navy">
                  {l.label} <ArrowRight size={16} aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
          <button type="button" className="btn btn-primary mt-4 w-full" onClick={() => open(`${whoOptions.find((o) => o.id === who)!.label}: ${pick.label}`)}>
            Talk it through with a counsellor
          </button>
        </div>
      )}
    </div>
  );
}
