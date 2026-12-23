import { Suspense } from "react";
import type { Metadata } from "next";
import CourseExplorer from "@/components/directory/CourseExplorer";
import { DemoNotice } from "@/components/ui";

export const metadata: Metadata = {
  title: "Explore courses",
  description: "Search and filter courses by level, discipline, study mode, duration and location. Compare eligibility and formats before you apply.",
  alternates: { canonical: "/courses" },
};

export default function CoursesPage() {
  return (
    <>
      <section className="border-b border-line bg-mist">
        <div className="wrap py-12 md:py-16">
          <h1 className="text-[34px] font-semibold leading-[1.1] md:text-[48px]">Explore courses</h1>
          <p className="mt-4 max-w-[58ch] text-[17px] leading-relaxed text-slate">Search programmes, filter by what matters to you, and open any course for eligibility and next steps.</p>
          <div className="mt-6 max-w-[760px]"><DemoNotice /></div>
        </div>
      </section>
      <Suspense fallback={<div className="wrap min-h-[900px] py-14"><div className="h-12 animate-pulse rounded-lg bg-mist" /></div>}>
        <CourseExplorer />
      </Suspense>
    </>
  );
}
