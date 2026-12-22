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
        if (location.includes("abroad") || location.includes("study_in_uk") || location.includes("study_in_canada") || location.includes("study_in_australia") || location.includes("study_in_germany")) {
          trackEvent("study_abroad_cta_clicked", { location, destination: country ?? "International" });
        }
      }}
    >
      <WhatsAppIcon size={iconSize} />
      <span>{children}</span>
    </a>
  );
}
