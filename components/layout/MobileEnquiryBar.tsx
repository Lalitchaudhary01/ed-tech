"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import { useEnquiry } from "@/components/forms/EnquiryProvider";
import WhatsAppLink from "@/components/privacy/WhatsAppLink";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { site } from "@/lib/site";

/**
 * Sticky call, WhatsApp and callback bar for phones.
 * On the home page it stays out of the way until the visitor has scrolled past the hero,
 * and it hides while the callback form is on screen, since the form is the same action.
 */
export default function MobileEnquiryBar() {
  const { open } = useEnquiry();
  const path = usePathname();
  const [scrolled, setScrolled] = useState(path !== "/");
  const [formInView, setFormInView] = useState(false);

  useEffect(() => {
    const home = path === "/";
    const onScroll = () => setScrolled(!home || window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const form = document.getElementById("callback");
    let io: IntersectionObserver | undefined;
    if (form) {
      io = new IntersectionObserver(([e]) => setFormInView(e.isIntersecting), { threshold: 0.15 });
      io.observe(form);
    } else {
      setFormInView(false);
    }
    return () => {
      window.removeEventListener("scroll", onScroll);
      io?.disconnect();
    };
  }, [path]);

  const hidden = !scrolled || formInView;
  useEffect(() => {
    document.documentElement.dataset.bar = hidden ? "off" : "on";
    return () => {
      delete document.documentElement.dataset.bar;
    };
  }, [hidden]);

  return (
    <div
      inert={hidden}
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white/95 px-4 py-2.5 backdrop-blur transition-transform duration-300 lg:hidden ${hidden ? "invisible translate-y-full" : "translate-y-0"}`}
      style={{ paddingBottom: "max(0.625rem, env(safe-area-inset-bottom))" }}
    >
      <div className="flex items-center gap-2.5">
        <button type="button" onClick={() => open()} className="btn btn-primary flex-1">
          Talk to a Counsellor
        </button>
        <WhatsAppLink
          location="mobile_bar"
          ariaLabel="Chat on WhatsApp"
          className="btn btn-secondary !px-0 w-11"
        >
          <WhatsAppIcon size={20} />
        </WhatsAppLink>
        <a
          href={`tel:${site.phoneHref}`}
          aria-label={`Call ${site.phone}`}
          className="btn btn-secondary !px-0 w-11"
        >
          <Phone size={20} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
