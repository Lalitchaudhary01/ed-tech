import type { Metadata } from "next";

export const metadata: Metadata = { title: "Disclaimer", description: "What our guidance does and does not promise.", alternates: { canonical: "/disclaimer" } };

export default function Disclaimer() {
  return (
    <article className="wrap py-14 md:py-20">
      <h1 className="text-[34px] font-semibold md:text-[44px]">Disclaimer</h1>
      <div className="prose-copy mt-8">
        <p>Counselling and application support do not guarantee admission, employment, placements or salary increases. Outcomes depend on the institution, the market and your own circumstances.</p>
        <p>Information about courses and institutions is provided for general guidance and may change. Confirm eligibility, fees, accreditation and recognition with the institution before you apply or pay any fee.</p>
        <p>We label an institution as Official Partner only where there is a confirmed, active written partnership. All other institutions are listed for information. We do not publish rankings, accreditation, placement or recognition claims unless they are verified and maintained.</p>
        <p>Courses, institutions and testimonials currently shown in this prototype are demo or placeholder content.</p>
      </div>
    </article>
  );
}
