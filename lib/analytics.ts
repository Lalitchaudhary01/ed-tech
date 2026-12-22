"use client";

export type AnalyticsEventName =
  | "course_search"
  | "university_search"
  | "course_detail_view"
  | "university_detail_view"
  | "compare_action"
  | "enquiry_form_started"
  | "enquiry_form_submitted"
  | "whatsapp_cta_clicked"
  | "study_abroad_cta_clicked"
  | "resource_article_view"
  | "callback_requested";

export const CONSENT_STORAGE_KEY = "disha.analytics-consent";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function isAnalyticsAllowed(): boolean {
  if (typeof window === "undefined") return false;
  if (!process.env.NEXT_PUBLIC_GA_ID) return false;
  try {
    return localStorage.getItem(CONSENT_STORAGE_KEY) === "accepted";
  } catch {
    return false;
  }
}

/**
 * Emits an analytics event only when NEXT_PUBLIC_GA_ID is configured
 * AND the visitor has explicitly accepted analytics cookies.
 */
export function trackEvent(
  event: AnalyticsEventName,
  params?: Record<string, string | number | boolean>,
): void {
  if (!isAnalyticsAllowed()) return;
  if (typeof window.gtag !== "function") return;
  window.gtag("event", event, params ?? {});
}
