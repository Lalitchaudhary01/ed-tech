"use client";

import { Check, Scale } from "lucide-react";
import { useCompare } from "./CompareContext";

export default function CompareToggleButton({
  kind,
  slug,
  label,
  variant = "compact",
}: {
  kind: "course" | "university";
  slug: string;
  label: string;
  variant?: "compact" | "button";
}) {
  const { hasCourse, hasUniversity, toggleCourse, toggleUniversity } = useCompare();
  const active = kind === "course" ? hasCourse(slug) : hasUniversity(slug);
  const toggle = () => (kind === "course" ? toggleCourse(slug) : toggleUniversity(slug));

  if (variant === "button") {
    return (
      <button
        type="button"
        aria-pressed={active}
        onClick={toggle}
        className={`btn w-full ${active ? "border border-emerald-deep bg-emerald-tint text-emerald-deep" : "btn-secondary"}`}
      >
        {active ? <Check size={16} aria-hidden="true" /> : <Scale size={16} aria-hidden="true" />}
        {active ? "Added to compare" : `Compare ${kind}`}
      </button>
    );
  }

  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={active ? `Remove ${label} from compare` : `Add ${label} to compare`}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle();
      }}
      className={`relative z-10 inline-flex min-h-8 items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
        active
          ? "border-emerald-deep bg-emerald-tint text-emerald-deep"
          : "border-line bg-white text-slate hover:border-navy hover:text-navy"
      }`}
    >
      {active ? <Check size={13} aria-hidden="true" /> : <Scale size={13} aria-hidden="true" />}
      {active ? "Compared" : "Compare"}
    </button>
  );
}
