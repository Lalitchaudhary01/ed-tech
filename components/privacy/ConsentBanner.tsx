"use client";

import Script from "next/script";
import Link from "next/link";
import { useEffect, useState } from "react";
import { CONSENT_STORAGE_KEY } from "@/lib/analytics";

const GA = process.env.NEXT_PUBLIC_GA_ID;

// Analytics is off by default. It loads only if NEXT_PUBLIC_GA_ID is set AND the visitor accepts.
export default function ConsentBanner() {
  const [choice, setChoice] = useState<"accepted" | "declined" | "unset" | "loading">("loading");

  useEffect(() => {
    try {
      setChoice((localStorage.getItem(CONSENT_STORAGE_KEY) as "accepted" | "declined") ?? "unset");
    } catch {
      setChoice("unset");
    }
  }, []);

  const decide = (v: "accepted" | "declined") => {
    try {
      localStorage.setItem(CONSENT_STORAGE_KEY, v);
    } catch {
      /* ignore */
    }
    setChoice(v);
  };

  return (
    <>
      {GA && choice === "accepted" && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA}`} strategy="afterInteractive" />
          <Script id="ga" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA}',{anonymize_ip:true});`}
          </Script>
        </>
      )}
      {choice === "unset" && GA && (
        <div
          role="region"
          aria-label="Cookie preferences"
          className="fixed bottom-20 left-4 right-4 z-50 rounded-xl border border-line bg-white p-4 shadow-xl sm:left-6 sm:right-auto sm:max-w-sm lg:bottom-6"
        >
          <p className="text-sm leading-relaxed text-ink">
            We use analytics cookies to understand how the site is used. They are off unless you accept.{" "}
            <Link href="/privacy-policy" className="font-medium text-emerald-deep underline underline-offset-2">
              Privacy Policy
            </Link>
          </p>
          <div className="mt-3 flex gap-2">
            <button type="button" className="btn btn-primary !min-h-10" onClick={() => decide("accepted")}>
              Accept
            </button>
            <button type="button" className="btn btn-secondary !min-h-10" onClick={() => decide("declined")}>
              Decline
            </button>
          </div>
        </div>
      )}
    </>
  );
}
