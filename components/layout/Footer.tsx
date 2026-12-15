import Link from "next/link";
import Logo from "@/components/ui/Logo";
import WhatsAppLink from "@/components/privacy/WhatsAppLink";
import { site } from "@/lib/site";
import { disciplines } from "@/lib/data/categories";

const col = "text-[14.5px] text-white/75 hover:text-white";

export default function Footer() {
  return (
    <footer className="mt-24 bg-navy-deep text-white max-lg:pb-20">
      <div className="wrap grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <Logo light />
          <p className="mt-5 max-w-[34ch] text-[14.5px] leading-relaxed text-white/75">
            Independent career and education guidance for students, working professionals and institutions across India.
          </p>
          {site.social.length > 0 && (
            <ul className="mt-5 flex gap-4">
              {site.social.map((s) => (
                <li key={s.label}>
                  <a className={col} href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav aria-label="Quick links" className="md:col-span-2">
          <h2 className="mb-4 text-sm font-semibold text-white">Quick links</h2>
          <ul className="space-y-2.5">
            {[
              ["Students", "/students"],
              ["Working Professionals", "/working-professionals"],
              ["Career Guidance", "/career-guidance"],
              ["About Us", "/about"],
              ["Partner With Us", "/university-partners"],
              ["Contact Us", "/contact"],
            ].map(([l, h]) => (
              <li key={h}><Link className={col} href={h}>{l}</Link></li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Courses and universities" className="md:col-span-3">
          <h2 className="mb-4 text-sm font-semibold text-white">Courses and universities</h2>
          <ul className="space-y-2.5">
            <li><Link className={col} href="/courses">All courses</Link></li>
            {disciplines.slice(0, 5).map((d) => (
              <li key={d.slug}><Link className={col} href={`/courses?discipline=${d.slug}`}>{d.name}</Link></li>
            ))}
            <li><Link className={col} href="/universities">Universities</Link></li>
            <li><Link className={col} href="/resources">Student resources</Link></li>
          </ul>
        </nav>

        <div className="md:col-span-3">
          <h2 className="mb-4 text-sm font-semibold text-white">Contact</h2>
          <ul className="space-y-2.5 text-[14.5px] text-white/75">
            <li><a className={col} href={`tel:${site.phoneHref}`}>{site.phone}</a></li>
            <li><a className={col} href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><WhatsAppLink location="footer" className={col}>WhatsApp</WhatsAppLink></li>
            <li>{site.address}</li>
            <li>{site.hours}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="wrap py-8">
          <p className="max-w-[90ch] text-[13px] leading-relaxed text-white/60">
            Disclaimer: We provide guidance and application support. We do not guarantee admission, employment, placements or salary increases. Admission decisions rest with each institution. Where we have a partnership with an institution, we state it on that institution&apos;s page. Information on this site is for general guidance; confirm eligibility, fees and recognition with the institution before applying. Courses and institutions shown in this prototype are demo content.
          </p>
          <div className="mt-6 flex flex-col gap-3 text-[13px] text-white/60 md:flex-row md:items-center md:justify-between">
            <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              <li><Link className="hover:text-white" href="/privacy-policy">Privacy Policy</Link></li>
              <li><Link className="hover:text-white" href="/terms">Terms and Conditions</Link></li>
              <li><Link className="hover:text-white" href="/disclaimer">Disclaimer</Link></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
