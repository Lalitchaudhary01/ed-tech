"use client";

import { useEffect } from "react";
import { trackEvent, type AnalyticsEventName } from "@/lib/analytics";

export default function PageViewTracker({
  event,
  slug,
  title,
}: {
  event: Extract<AnalyticsEventName, "course_detail_view" | "university_detail_view" | "resource_article_view">;
  slug: string;
  title: string;
}) {
  useEffect(() => {
    trackEvent(event, { slug, title });
  }, [event, slug, title]);

  return null;
}
