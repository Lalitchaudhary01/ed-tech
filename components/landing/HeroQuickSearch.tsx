"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search } from "lucide-react";

const QUICK_CHIPS = [
  { label: "Management", href: "/courses?discipline=management" },
  { label: "Online MBA", href: "/courses?q=Online+MBA" },
  { label: "IT & Computing", href: "/courses?discipline=it-computer-applications" },
  { label: "Commerce", href: "/courses?discipline=commerce-finance" },
  { label: "Engineering", href: "/courses?discipline=engineering-technology" },
] as const;

export default function HeroQuickSearch() {
  const [q, setQ] = useState("");
  const router = useRouter();

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = q.trim();
    router.push(trimmed ? `/courses?q=${encodeURIComponent(trimmed)}` : "/courses");
  };

  return (
    <div className="ld mx-auto mt-7 max-w-[660px]" style={{ "--i": "5" } as React.CSSProperties}>
      <form
        onSubmit={onSubmit}
        role="search"
        aria-label="Search courses and universities"
        className="flex items-center gap-2 rounded-xl border border-line bg-white p-1.5 shadow-[0_10px_28px_-16px_rgba(23,59,91,0.28)]"
      >
        <label htmlFor="hero-course-search" className="sr-only">
          Search courses, streams or colleges
        </label>
        <Search size={18} className="ml-3 shrink-0 text-slate" aria-hidden="true" />
        <input
          id="hero-course-search"
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search courses or streams (e.g. MBA, BCA, nursing)"
          className="min-h-10 min-w-0 w-full bg-transparent px-2 text-[15px] text-ink placeholder:text-slate/75 focus:outline-none"
        />
        <button
          type="submit"
          className="inline-flex min-h-10 shrink-0 items-center justify-center rounded-lg bg-navy px-4 text-sm font-semibold !text-white transition-colors hover:bg-navy-deep"
        >
          Search
        </button>
      </form>
      <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs">
        <span className="text-slate">Popular:</span>
        {QUICK_CHIPS.map((chip) => (
          <Link
            key={chip.href}
            href={chip.href}
            className="rounded-full border border-line bg-white px-3 py-1 font-medium text-ink/85 transition-colors hover:border-navy hover:text-navy"
          >
            {chip.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
