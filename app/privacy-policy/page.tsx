import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy", description: "How we collect, use and protect your personal information.", alternates: { canonical: "/privacy-policy" } };

export default function Privacy() {
  return (
    <article className="wrap py-14 md:py-20">
      <h1 className="text-[34px] font-semibold md:text-[44px]">Privacy Policy</h1>
      <p className="mt-3 rounded-lg bg-mist px-4 py-3 text-sm text-slate">Draft for legal review. This text is a starting structure and must be reviewed by a qualified professional, including for compliance with the Digital Personal Data Protection Act, 2023, before launch.</p>
      <div className="prose-copy mt-8">
        <h2>Information we collect</h2>
        <p>When you submit an enquiry we collect the details you enter, such as your name, mobile number, email, education or work background, preferences, and the time of your consent. We also record the page you submitted from and campaign (UTM) parameters if present.</p>
        <h2>Why we collect it</h2>
        <p>To respond to your enquiry, provide counselling, suggest suitable programmes, support applications you choose to make, and improve our service. We send marketing messages only if you give separate consent.</p>
        <h2>Sharing</h2>
        <p>We share your details with an institution only when you ask us to support an application to it or give permission. We do not sell personal information.</p>
        <h2>Retention</h2>
        <p>We keep enquiry records only as long as needed for the purposes above or as required by law, then delete or anonymise them.</p>
        <h2>Your rights</h2>
        <ul>
          <li>Ask to access, correct or delete your information.</li>
          <li>Withdraw consent for marketing at any time.</li>
          <li>Raise a concern with our grievance contact.</li>
        </ul>
        <h2>Cookies and analytics</h2>
        <p>Analytics cookies are used only if you accept them. You can decline without affecting your use of the site.</p>
        <h2>Contact and grievances</h2>
        <p>Write to <a className="font-medium text-emerald-deep underline" href={`mailto:${site.email}`}>{site.email}</a>. A named grievance officer will be listed here before launch.</p>
      </div>
    </article>
  );
}
