import type { Metadata } from "next";
import { Phone, Mail, MapPin } from "lucide-react";
import StepForm from "@/components/forms/StepForm";
import { contactForm } from "@/lib/forms";
import WhatsAppLink from "@/components/privacy/WhatsAppLink";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact us",
  description: "Call, WhatsApp, email or send us a message. We reply within one working day.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  const rows = [
    { icon: Phone, label: "Call", value: site.phone, href: `tel:${site.phoneHref}`, isWa: false },
    { icon: WhatsAppIcon, label: "WhatsApp", value: "Start a chat", href: "", isWa: true },
    { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}`, isWa: false },
  ];
  return (
    <>
      <section className="border-b border-line bg-mist">
        <div className="wrap py-14 md:py-20">
          <h1 className="text-[36px] font-semibold leading-[1.08] tracking-[-0.03em] md:text-[52px]">Contact us</h1>
          <p className="mt-4 max-w-[52ch] text-[18px] text-slate">Reach us the way that suits you. We reply within one working day.</p>
        </div>
      </section>
      <div className="wrap grid gap-12 py-14 lg:grid-cols-12 lg:gap-16 lg:py-20">
        <div className="lg:col-span-5">
          <ul className="divide-y divide-line border-y border-line">
            {rows.map((r) => (
              <li key={r.label}>
                {r.isWa ? (
                  <WhatsAppLink location="contact_page" className="flex min-h-[72px] items-center gap-4 hover:text-emerald-deep">
                    <r.icon size={20} className="text-emerald-deep" aria-hidden="true" />
                    <span><span className="block text-sm text-slate">{r.label}</span><span className="block text-[17px] font-semibold text-navy">{r.value}</span></span>
                  </WhatsAppLink>
                ) : (
                  <a href={r.href} className="flex min-h-[72px] items-center gap-4 hover:text-emerald-deep">
                    <r.icon size={20} className="text-emerald-deep" aria-hidden="true" />
                    <span><span className="block text-sm text-slate">{r.label}</span><span className="block text-[17px] font-semibold text-navy">{r.value}</span></span>
                  </a>
                )}
              </li>
            ))}
            <li className="flex min-h-[72px] items-center gap-4">
              <MapPin size={20} className="text-emerald-deep" aria-hidden />
              <span><span className="block text-sm text-slate">Office and hours</span><span className="block text-[16px] text-navy">{site.address}</span><span className="block text-sm text-slate">{site.hours}</span></span>
            </li>
          </ul>
          <p className="mt-6 text-sm leading-relaxed text-slate">
            {site.hasPlaceholderContact
              ? "Contact details shown are placeholders until the business confirms them."
              : `Replies within one working day · ${site.hours}`}
          </p>
        </div>
        <div className="rounded-2xl border border-line bg-white p-6 md:p-9 lg:col-span-7">
          <h2 className="mb-6 text-xl font-semibold">Send a message</h2>
          <StepForm def={contactForm} />
        </div>
      </div>
    </>
  );
}
