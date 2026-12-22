import type { Metadata } from "next";
import { Suspense } from "react";
import CompareView from "@/components/directory/CompareView";
import { DemoNotice } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Compare courses & universities",
  description: `Compare programmes and institutions side by side on eligibility, study mode, duration, verified fees, and partnership status on ${site.name}.`,
  alternates: { canonical: "/compare" },
};

export default function ComparePage() {
  return (
    <>
      <section className="border-b border-line bg-mist">
        <div className="wrap py-12 md:py-16">
          <h1 className="text-[34px] font-semibold leading-[1.1] md:text-[48px]">
            Compare options side by side
          </h1>
          <p className="mt-4 max-w-[60ch] text-[17px] leading-relaxed text-slate">
            Weigh up eligibility, duration, study mode, verified fees, and partner disclosures before you apply. Unverified figures are left blank rather than guessed.
          </p>
          <div className="mt-6 max-w-[760px]">
            <DemoNotice />
          </div>
        </div>
      </section>
      <Suspense fallback={<div className="wrap py-14"><div className="h-40 animate-pulse rounded-xl bg-mist" /></div>}>
        <CompareView />
      </Suspense>
    </>
  );
}
