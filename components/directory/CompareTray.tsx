"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Scale, X } from "lucide-react";
import { useCompare } from "./CompareContext";

export default function CompareTray() {
  const pathname = usePathname();
  const { courseSlugs, universitySlugs, clearCourses, clearUniversities } = useCompare();

  const total = courseSlugs.length + universitySlugs.length;
  if (total === 0 || pathname === "/compare") return null;

  const preferredTab = courseSlugs.length > 0 ? "courses" : "universities";
  const desktopLabel =
    courseSlugs.length > 0 && universitySlugs.length > 0
      ? `${courseSlugs.length} course${courseSlugs.length === 1 ? "" : "s"}, ${universitySlugs.length} universit${universitySlugs.length === 1 ? "y" : "ies"}`
      : courseSlugs.length > 0
        ? `${courseSlugs.length} course${courseSlugs.length === 1 ? "" : "s"} selected`
        : `${universitySlugs.length} universit${universitySlugs.length === 1 ? "y" : "ies"} selected`;

  return (
    <div
      role="region"
      aria-label="Comparison tray"
      className="fixed bottom-38 right-4 z-40 flex max-w-[calc(100vw-2rem)] items-center gap-2.5 rounded-xl border border-navy/20 bg-navy-deep px-3.5 py-2.5 text-white shadow-[0_16px_40px_-12px_rgba(15,42,67,0.45)] sm:gap-3 sm:px-4 sm:py-3 lg:bottom-24 lg:right-6"
    >
      <Scale size={18} className="shrink-0 text-emerald" aria-hidden="true" />
      <span className="text-sm font-medium sm:hidden">{total} selected</span>
      <span className="hidden text-sm font-medium sm:inline">{desktopLabel}</span>
      <Link
        href={`/compare?tab=${preferredTab}`}
        className="inline-flex min-h-9 items-center gap-1 rounded-lg bg-emerald-deep px-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#155a43]"
      >
        Compare <ArrowRight size={14} aria-hidden="true" />
      </Link>
      <button
        type="button"
        aria-label="Clear comparison tray"
        onClick={() => {
          clearCourses();
          clearUniversities();
        }}
        className="flex h-9 w-9 items-center justify-center rounded-lg text-white/75 hover:bg-white/10 hover:text-white"
      >
        <X size={16} aria-hidden="true" />
      </button>
    </div>
  );
}
