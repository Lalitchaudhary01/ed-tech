import Link from "next/link";
import { ArrowRight, Building, CheckCircle2 } from "lucide-react";

const BENEFITS = [
  "Counselling-led student outreach aligned with programme eligibility",
  "Transparent partner disclosures on every institution profile",
  "Structured application coordination from enquiry through enrolment",
] as const;

export default function PartnerB2BSection() {
  return (
    <section className="border-y border-line bg-mist py-16 md:py-22" aria-labelledby="partner-b2b-h">
      <div className="wrap grid items-center gap-10 rounded-3xl border border-line bg-white p-7 md:p-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-emerald">
            <Building size={14} aria-hidden="true" />
            University Partnerships
          </p>
          <h2 id="partner-b2b-h" className="mt-3 max-w-[24ch] text-[28px] font-bold leading-[1.15] text-navy md:text-[36px]">
            Let&apos;s Build Better Education Opportunities Together.
          </h2>
          <p className="mt-4 max-w-[58ch] text-[16px] leading-relaxed text-slate">
            Yuktaro connects Indian universities, autonomous colleges and UGC-entitled online providers with prospective students who match each programme&apos;s eligibility and format.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/partner-with-us" className="btn btn-navy !min-h-12 !px-6">
              Become a University Partner
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link href="/contact" className="btn btn-secondary !min-h-12 !px-6">
              Contact Partnerships Desk
            </Link>
          </div>
        </div>

        <div className="rounded-2xl border border-line bg-mist/70 p-6 lg:col-span-5">
          <h3 className="text-base font-bold text-navy">How institutional collaboration works</h3>
          <ul className="mt-4 space-y-3">
            {BENEFITS.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/85">
                <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-emerald" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
