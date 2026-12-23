"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, BookOpen, Building2, FileText, Search, X } from "lucide-react";
import ModalDialog from "@/components/ui/ModalDialog";
import { formatDuration } from "@/lib/data/categories";
import { searchSite } from "@/lib/search";

interface ApiInstHit {
  id: string;
  slug: string;
  name: string;
  entityKind: "university" | "college";
  state: string;
  district: string;
  category: string;
}

export default function SearchDialog({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const [apiHits, setApiHits] = useState<ApiInstHit[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      requestAnimationFrame(() => inputRef.current?.focus());
    } else {
      setQuery("");
      setApiHits([]);
    }
  }, [open]);

  useEffect(() => {
    const q = query.trim();
    if (!open || q.length < 2) {
      setApiHits([]);
      return;
    }
    const ctrl = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/institutions?q=${encodeURIComponent(q)}&limit=5`, { signal: ctrl.signal });
        if (!res.ok) return;
        const json = (await res.json()) as { items?: ApiInstHit[] };
        if (Array.isArray(json.items)) setApiHits(json.items);
      } catch {
        /* ignore aborted */
      }
    }, 180);
    return () => {
      clearTimeout(timer);
      ctrl.abort();
    };
  }, [query, open]);

  const results = searchSite(query, 4);
  const shownInstitutions = apiHits.length > 0 ? apiHits : results.universities.map((u) => ({
    id: u.slug,
    slug: u.slug,
    name: u.name,
    entityKind: "university" as const,
    state: u.state,
    district: u.city,
    category: u.type,
  }));
  const hasAny =
    results.courses.length > 0 || shownInstitutions.length > 0 || results.articles.length > 0;

  return (
    <ModalDialog
      open={open}
      onClose={onClose}
      ariaLabelledBy="omni-search-title"
      className="m-auto mt-16 w-[calc(100%-2rem)] max-w-[640px] rounded-2xl border border-line bg-white p-0 shadow-2xl backdrop:bg-navy-deep/55"
    >
      {open && (
        <div className="flex max-h-[82vh] flex-col">
          <h2 id="omni-search-title" className="sr-only">
            Search courses, universities, and guides
          </h2>
          <div className="flex items-center gap-3 border-b border-line px-4 py-3">
            <Search size={18} className="shrink-0 text-slate" aria-hidden="true" />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search courses, universities, entrance exams or guides…"
              aria-label="Search courses, universities, and guides"
              className="w-full bg-transparent text-[15px] text-ink placeholder:text-slate/70 focus:outline-none"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close search"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate hover:bg-mist hover:text-navy"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          <div className="overflow-y-auto p-4 space-y-5">
            {!hasAny ? (
              <div className="py-8 text-center">
                <p className="text-[15px] font-medium text-navy">No direct matches for &ldquo;{query}&rdquo;</p>
                <p className="mt-1 text-sm text-slate">Try searching by degree (MBA, BCA, B.Com) or city/state.</p>
              </div>
            ) : (
              <>
                {results.courses.length > 0 && (
                  <section aria-label="Courses">
                    <h3 className="mb-2 flex items-center gap-1.5 px-2 text-xs font-semibold uppercase tracking-wider text-slate">
                      <BookOpen size={13} aria-hidden="true" />
                      {query.trim() ? "Courses" : "Popular courses"}
                    </h3>
                    <ul className="space-y-1">
                      {results.courses.map((c) => (
                        <li key={c.slug}>
                          <Link
                            href={`/courses/${c.slug}`}
                            onClick={onClose}
                            className="flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 hover:bg-mist"
                          >
                            <span>
                              <span className="block text-[15px] font-semibold text-navy">{c.title}</span>
                              <span className="text-xs text-slate">
                                {c.level} · {formatDuration(c.months)} · {c.modes.join(", ")}
                              </span>
                            </span>
                            <ArrowRight size={15} className="shrink-0 text-slate" aria-hidden="true" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                {shownInstitutions.length > 0 && (
                  <section aria-label="Universities and Colleges">
                    <h3 className="mb-2 flex items-center gap-1.5 px-2 text-xs font-semibold uppercase tracking-wider text-slate">
                      <Building2 size={13} aria-hidden="true" />
                      {query.trim() ? "Indian Universities & Colleges" : "Verified Indian Universities"}
                    </h3>
                    <ul className="space-y-1">
                      {shownInstitutions.map((u) => (
                        <li key={u.id}>
                          <Link
                            href={u.entityKind === "college" ? `/colleges/${u.slug}` : `/universities/${u.slug}`}
                            onClick={onClose}
                            className="flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 hover:bg-mist"
                          >
                            <span>
                              <span className="block text-[15px] font-semibold text-navy">{u.name}</span>
                              <span className="text-xs text-slate">
                                {u.district}, {u.state} · {u.category}
                              </span>
                            </span>
                            <ArrowRight size={15} className="shrink-0 text-slate" aria-hidden="true" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                {results.articles.length > 0 && (
                  <section aria-label="Guides">
                    <h3 className="mb-2 flex items-center gap-1.5 px-2 text-xs font-semibold uppercase tracking-wider text-slate">
                      <FileText size={13} aria-hidden="true" /> Guides
                    </h3>
                    <ul className="space-y-1">
                      {results.articles.map((a) => (
                        <li key={a.slug}>
                          <Link
                            href={`/resources/${a.slug}`}
                            onClick={onClose}
                            className="flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 hover:bg-mist"
                          >
                            <span>
                              <span className="block text-[15px] font-semibold text-navy">{a.title}</span>
                              <span className="text-xs text-slate">
                                {a.category} · {a.minutes} min read
                              </span>
                            </span>
                            <ArrowRight size={15} className="shrink-0 text-slate" aria-hidden="true" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
              </>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-mist/60 px-4 py-3 text-xs text-slate">
            <div className="flex gap-3">
              <Link
                href={query.trim() ? `/courses?q=${encodeURIComponent(query.trim())}` : "/courses"}
                onClick={onClose}
                className="font-semibold text-emerald-deep hover:text-navy"
              >
                Search all courses →
              </Link>
              <Link
                href="/compare"
                onClick={onClose}
                className="font-semibold text-navy hover:text-emerald-deep"
              >
                Compare tool →
              </Link>
            </div>
            <span className="hidden sm:inline">Esc to close</span>
          </div>
        </div>
      )}
    </ModalDialog>
  );
}
