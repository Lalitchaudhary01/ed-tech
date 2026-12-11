import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms and Conditions", description: "Terms for using this website and our guidance services.", alternates: { canonical: "/terms" } };

export default function Terms() {
  return (
    <article className="wrap py-14 md:py-20">
      <h1 className="text-[34px] font-semibold md:text-[44px]">Terms and Conditions</h1>
      <p className="mt-3 rounded-lg bg-mist px-4 py-3 text-sm text-slate">Draft for legal review. Have this reviewed by a qualified professional before launch.</p>
      <div className="prose-copy mt-8">
        <h2>Use of this site</h2>
        <p>The information here is for general guidance. You are responsible for confirming eligibility, fees, recognition and deadlines directly with the institution before applying.</p>
        <h2>Our services</h2>
        <p>We provide counselling and application support. We do not guarantee admission, employment, placements or salary increases. Admission decisions are made by institutions.</p>
        <h2>Institutional relationships</h2>
        <p>Some institutions are our partners and may pay us for supported admissions. Partners are labelled as Official Partner. Recommendations are made on suitability.</p>
        <h2>Information accuracy</h2>
        <p>We aim to publish accurate and verifiable information, and show fees only when verified and date-stamped. Information can change; the institution's official notice prevails.</p>
        <h2>Your submissions</h2>
        <p>You confirm that the details you submit are accurate and that you are permitted to share them. See our Privacy Policy.</p>
        <h2>Limitation of liability</h2>
        <p>To the extent permitted by law, we are not liable for decisions made solely on information on this site or for the acts of third-party institutions.</p>
        <h2>Changes</h2>
        <p>We may update these terms. The date of the latest update will appear here.</p>
      </div>
    </article>
  );
}
