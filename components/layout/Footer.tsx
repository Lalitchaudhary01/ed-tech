import Link from "next/link";
import Logo from "@/components/ui/Logo";
import WhatsAppLink from "@/components/privacy/WhatsAppLink";
import { site } from "@/lib/site";

const linkCls = "text-[14.5px] text-white/75 transition-colors hover:text-gold";

export default function Footer() {
  return (
    <footer className="mt-24 bg-navy-deep text-white max-lg:pb-20">
      <div className="wrap grid gap-10 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <Logo light />
          <p className="mt-3 text-xs font-semibold uppercase tracking-[0.12em] text-gold">
            {site.tagline}
          </p>
          <p className="mt-4 max-w-[36ch] text-[14.5px] leading-relaxed text-white/75">
            {site.description}
          </p>
          {site.social.length > 0 && (
            <ul className="mt-5 flex gap-4">
              {site.social.map((s) => (
                <li key={s.label}>
                  <a className={linkCls} href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav aria-label="Discover" className="md:col-span-2">
          <h2 className="mb-4 text-sm font-semibold !text-white">Discover</h2>
          <ul className="space-y-2.5">
            <li><Link className={linkCls} href="/universities">Indian Universities</Link></li>
            <li><Link className={linkCls} href="/colleges">Indian Colleges</Link></li>
            <li><Link className={linkCls} href="/courses">Explore Courses</Link></li>
            <li><Link className={linkCls} href="/universities-in-india">Universities by State</Link></li>
            <li><Link className={linkCls} href="/online-degrees">Online Degrees</Link></li>
            <li><Link className={linkCls} href="/compare">Compare Options</Link></li>
          </ul>
        </nav>

        <nav aria-label="Categories and Guidance" className="md:col-span-3">
          <h2 className="mb-4 text-sm font-semibold !text-white">India Guides &amp; Info</h2>
          <ul className="space-y-2.5">
            <li><Link className={linkCls} href="/study-in-india">Study in India</Link></li>
            <li><Link className={linkCls} href="/government-universities-in-india">Government Universities</Link></li>
            <li><Link className={linkCls} href="/private-universities-in-india">Private Universities</Link></li>
            <li><Link className={linkCls} href="/online-mba">Online MBA in India</Link></li>
            <li><Link className={linkCls} href="/working-professionals">For Professionals</Link></li>
            <li><Link className={linkCls} href="/resources">Resources &amp; Blog</Link></li>
            <li><Link className={linkCls} href="/about">About Yuktaro</Link></li>
            <li><Link className={linkCls} href="/partner-with-us">Partner With Us</Link></li>
          </ul>
        </nav>

        <div className="md:col-span-3">
          <h2 className="mb-4 text-sm font-semibold !text-white">Contact</h2>
          <ul className="space-y-2.5 text-[14.5px] text-white/75">
            <li><Link className={linkCls} href="/contact">Contact Page</Link></li>
            <li><a className={linkCls} href={`tel:${site.phoneHref}`}>{site.phone}</a></li>
            <li><a className={linkCls} href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><WhatsAppLink location="footer" className={linkCls}>WhatsApp Advisor</WhatsAppLink></li>
            <li className="text-xs text-white/60">{site.hours}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="wrap py-8">
          <p className="max-w-[92ch] text-[13px] leading-relaxed text-white/60">
            Disclaimer: Yuktaro provides Indian education discovery, institution comparison and admission guidance. We do not guarantee admission, employment, placements or salary increases. Admission decisions rest solely with the respective institution. Institution partnerships are explicitly disclosed; third-party AICTE/API sourced records, official university portals and development placeholders are clearly distinguished.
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
