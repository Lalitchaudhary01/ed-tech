import { Suspense } from "react";
import type { Metadata } from "next";
import UniversityExplorer from "@/components/directory/UniversityExplorer";
import { DemoNotice } from "@/components/ui";

export const metadata: Metadata = {
  title: "Explore universities",
  description: "Browse institutions by state, programme, study mode and type. Partner status is shown clearly on every profile.",
  alternates: { canonical: "/universities" },
};

export default function UniversitiesPage() {
  return (
    <>
      <section className="border-b border-line bg-mist">
        <div className="wrap py-12 md:py-16">
          <h1 className="text-[34px] font-semibold leading-[1.1] md:text-[48px]">Explore universities</h1>
          <p className="mt-4 max-w-[60ch] text-[17px] leading-relaxed text-slate">
            Compare institutions on programmes, location and study mode. "Official Partner" appears only where we have a confirmed, active written partnership. Every other institution is listed for information.
          </p>
          <div className="mt-6 max-w-[760px]"><DemoNotice /></div>
        </div>
      </section>
      <Suspense fallback={<div className="wrap py-14"><div className="h-12 animate-pulse rounded-lg bg-mist" /></div>}>
        <UniversityExplorer />
      </Suspense>
    </>
  );
}
