import Link from "next/link";
import { ArrowRight } from "lucide-react";
import FormatComparisonTable from "@/components/directory/FormatComparisonTable";

export default function FormatComparisonSection() {
  return (
    <section className="wrap py-16 md:py-20" aria-labelledby="format-preview-h">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 id="format-preview-h" className="text-[28px] font-semibold leading-[1.15] md:text-[38px]">
            On-campus, online, or weekend: how formats compare
          </h2>
          <p className="mt-2 max-w-[58ch] text-[16.5px] text-slate">
            Choosing the right delivery format matters as much as choosing the degree title.
          </p>
        </div>
        <Link href="/compare" className="btn btn-text shrink-0 gap-1.5">
          Open full comparison tool <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
      <FormatComparisonTable compact />
    </section>
  );
}
