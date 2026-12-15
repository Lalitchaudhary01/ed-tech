"use client";

import { trackEvent } from "@/lib/analytics";
import { whatsappLink } from "@/lib/site";

export default function WhatsAppLink({
  location,
  text,
  className,
  ariaLabel,
  children,
}: {
  location: string;
  text?: string;
  className?: string;
  ariaLabel?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={whatsappLink(text)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className={className}
      onClick={() => trackEvent("whatsapp_cta_clicked", { location })}
    >
      {children}
    </a>
  );
}
