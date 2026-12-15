"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { trackEvent } from "@/lib/analytics";

export const MAX_COMPARE_ITEMS = 3;
const STORAGE_KEY = "disha.compare.v1";

interface CompareState {
  courses: string[];
  universities: string[];
}

interface CompareContextValue {
  courseSlugs: string[];
  universitySlugs: string[];
  toggleCourse: (slug: string) => void;
  toggleUniversity: (slug: string) => void;
  setCourseSlugs: (slugs: string[]) => void;
  setUniversitySlugs: (slugs: string[]) => void;
  clearCourses: () => void;
  clearUniversities: () => void;
  hasCourse: (slug: string) => boolean;
  hasUniversity: (slug: string) => boolean;
}

const CompareCtx = createContext<CompareContextValue | null>(null);

export function useCompare(): CompareContextValue {
  const ctx = useContext(CompareCtx);
  if (!ctx) {
    throw new Error("useCompare must be used within CompareProvider");
  }
  return ctx;
}

export function CompareProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<CompareState>({ courses: [], universities: [] });
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<CompareState>;
        setState({
          courses: Array.isArray(parsed.courses) ? parsed.courses.slice(0, MAX_COMPARE_ITEMS) : [],
          universities: Array.isArray(parsed.universities) ? parsed.universities.slice(0, MAX_COMPARE_ITEMS) : [],
        });
      }
    } catch {
      /* storage unavailable */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* storage unavailable */
    }
  }, [state, hydrated]);

  const toggleCourse = useCallback((slug: string) => {
    setState((prev) => {
      const exists = prev.courses.includes(slug);
      trackEvent("compare_action", { kind: "course", slug, action: exists ? "remove" : "add" });
      if (exists) return { ...prev, courses: prev.courses.filter((s) => s !== slug) };
      if (prev.courses.length >= MAX_COMPARE_ITEMS) {
        return { ...prev, courses: [...prev.courses.slice(1), slug] };
      }
      return { ...prev, courses: [...prev.courses, slug] };
    });
  }, []);

  const toggleUniversity = useCallback((slug: string) => {
    setState((prev) => {
      const exists = prev.universities.includes(slug);
      trackEvent("compare_action", { kind: "university", slug, action: exists ? "remove" : "add" });
      if (exists) return { ...prev, universities: prev.universities.filter((s) => s !== slug) };
      if (prev.universities.length >= MAX_COMPARE_ITEMS) {
        return { ...prev, universities: [...prev.universities.slice(1), slug] };
      }
      return { ...prev, universities: [...prev.universities, slug] };
    });
  }, []);

  const setCourseSlugs = useCallback((slugs: string[]) => {
    setState((prev) => ({ ...prev, courses: slugs.slice(0, MAX_COMPARE_ITEMS) }));
  }, []);

  const setUniversitySlugs = useCallback((slugs: string[]) => {
    setState((prev) => ({ ...prev, universities: slugs.slice(0, MAX_COMPARE_ITEMS) }));
  }, []);

  const clearCourses = useCallback(() => {
    setState((prev) => ({ ...prev, courses: [] }));
  }, []);

  const clearUniversities = useCallback(() => {
    setState((prev) => ({ ...prev, universities: [] }));
  }, []);

  const hasCourse = useCallback((slug: string) => state.courses.includes(slug), [state.courses]);
  const hasUniversity = useCallback((slug: string) => state.universities.includes(slug), [state.universities]);

  return (
    <CompareCtx.Provider
      value={{
        courseSlugs: state.courses,
        universitySlugs: state.universities,
        toggleCourse,
        toggleUniversity,
        setCourseSlugs,
        setUniversitySlugs,
        clearCourses,
        clearUniversities,
        hasCourse,
        hasUniversity,
      }}
    >
      {children}
    </CompareCtx.Provider>
  );
}
