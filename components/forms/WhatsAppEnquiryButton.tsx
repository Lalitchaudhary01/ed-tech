"use client";

import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { trackEvent } from "@/lib/analytics";
import {
  buildCourseWhatsAppMessage,
  buildUniversityWhatsAppMessage,
  GENERAL_WHATSAPP_MESSAGE,
  whatsappLink,
} from "@/lib/site";

export type WhatsAppEnquiryButtonProps = {
  kind?: "university" | "course" | "general";
  universityName?: string;
  country?: string;
  state?: string;
  courseName?: string;
  studyMode?: string;
  message?: string;
  location: string;
  className?: string;
  ariaLabel?: string;
  iconSize?: number;
  children?: React.ReactNode;
};

export default function WhatsAppEnquiryButton({
  kind = "general",
  universityName,
  country,
  state,
  courseName,
  studyMode,
  message,
  location,
  className = "btn btn-primary",
  ariaLabel,
  iconSize = 16,
  children = "Enquire on WhatsApp",
}: WhatsAppEnquiryButtonProps) {
  const text =
    message ??
    (kind === "university" && universityName
      ? buildUniversityWhatsAppMessage({
          universityName,
          country: country ?? "India",
          state,
          courseName,
        })
      : kind === "course" && courseName
        ? buildCourseWhatsAppMessage({
            courseName,
            country,
            studyMode,
          })
        : GENERAL_WHATSAPP_MESSAGE);

  return (
    <a
      href={whatsappLink(text)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className={className}
      onClick={() => {
        trackEvent("whatsapp_cta_clicked", { location, kind });
      }}
    >
      <WhatsAppIcon size={iconSize} />
      <span>{children}</span>
    </a>
  );
}
