"use client";

import { useEffect, useState } from "react";
import { PhoneCall, Send, X } from "lucide-react";
import { useEnquiry } from "@/components/forms/EnquiryProvider";
import { Mark } from "@/components/ui/Logo";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { trackEvent } from "@/lib/analytics";
import {
  buildCourseWhatsAppMessage,
  GENERAL_WHATSAPP_MESSAGE,
  site,
  whatsappLink,
} from "@/lib/site";

const QUICK_PROMPTS: ReadonlyArray<{ label: string; text: string }> = [
  {
    label: "Courses after Class 12",
    text: buildCourseWhatsAppMessage({
      courseName: "Undergraduate Courses (BBA / BCA / B.Tech)",
      country: "India",
      studyMode: "On-campus",
    }),
  },
  {
    label: "MBA / Online MBA",
    text: buildCourseWhatsAppMessage({
      courseName: "MBA / Online MBA",
      country: "India",
      studyMode: "Online / Hybrid",
    }),
  },
  {
    label: "Study Abroad (UK / Canada / Germany)",
    text: buildCourseWhatsAppMessage({
      courseName: "MS / Postgraduate / UG Abroad",
      country: "United Kingdom / Canada / Australia / Germany",
      studyMode: "On-campus",
    }),
  },
];

export default function FloatingWhatsAppChat() {
  const { open: openEnquiryModal } = useEnquiry();
  const [chatOpen, setChatOpen] = useState(false);
  const [message, setMessage] = useState(GENERAL_WHATSAPP_MESSAGE);

  useEffect(() => {
    if (!chatOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setChatOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [chatOpen]);

  const handleSend = () => {
    trackEvent("whatsapp_cta_clicked", { location: "floating_chat_box", kind: "floating" });
  };

  return (
    <div className="fixed bottom-20 right-4 z-40 flex flex-col items-end gap-3 lg:bottom-6 lg:right-6">
      {chatOpen && (
        <div
          id="yuktaro-whatsapp-dialog"
          role="dialog"
          aria-label="Yuktaro WhatsApp chat box"
          className="w-[min(22.5rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-line bg-white shadow-[0_24px_56px_-18px_rgba(16,28,53,0.42)]"
        >
          <div className="flex items-center justify-between gap-3 bg-navy px-4 py-3.5 text-white">
            <div className="flex items-center gap-2.5">
              <Mark size={28} className="shrink-0 rounded-[8px] ring-1 ring-white/20" />
              <div>
                <p className="text-sm font-bold leading-tight">{site.name} Admissions Desk</p>
                <p className="mt-0.5 flex items-center gap-1.5 text-[11.5px] text-white/75">
                  <span className="inline-block h-2 w-2 rounded-full bg-[#25D366]" aria-hidden="true" />
                  {site.phone} · {site.hours}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setChatOpen(false)}
              aria-label="Close WhatsApp chat box"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-white/75 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>

          <div className="space-y-3 bg-mist/75 p-4">
            <div className="rounded-xl rounded-tl-sm border border-line bg-white p-3 text-[13.5px] leading-relaxed text-ink">
              Hi! Select a topic or edit your message below. Clicking send opens WhatsApp where you can press Send to chat with our advisor.
            </div>

            <div>
              <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate">
                Quick enquiry templates
              </p>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt.label}
                    type="button"
                    onClick={() => setMessage(prompt.text)}
                    className="rounded-full border border-line bg-white px-2.5 py-1 text-xs font-medium text-navy transition-colors hover:border-emerald hover:text-emerald"
                  >
                    {prompt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="floating-wa-msg" className="sr-only">
                Your WhatsApp enquiry message
              </label>
              <textarea
                id="floating-wa-msg"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your question about courses, universities or eligibility..."
                className="field-input !min-h-[88px] py-2 text-[13px] leading-relaxed"
              />
            </div>

            <a
              href={whatsappLink(message.trim() || GENERAL_WHATSAPP_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleSend}
              className="btn btn-primary w-full !min-h-11 text-sm"
            >
              <Send size={15} aria-hidden="true" />
              Open in WhatsApp
            </a>

            <button
              type="button"
              onClick={() => {
                setChatOpen(false);
                openEnquiryModal(message.trim() || undefined);
              }}
              className="flex w-full items-center justify-center gap-1.5 py-1 text-xs font-semibold text-navy hover:text-emerald"
            >
              <PhoneCall size={13} aria-hidden="true" />
              Prefer a callback? Request free guidance
            </button>
          </div>
        </div>
      )}

      <div className="group relative flex items-center">
        {!chatOpen && (
          <span
            role="tooltip"
            className="pointer-events-none mr-3 hidden whitespace-nowrap rounded-lg bg-navy px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-lg transition-opacity duration-150 lg:block lg:group-hover:opacity-100"
          >
            Chat with Yuktaro Advisor on WhatsApp
          </span>
        )}
        <button
          type="button"
          onClick={() => setChatOpen((prev) => !prev)}
          aria-expanded={chatOpen}
          aria-controls="yuktaro-whatsapp-dialog"
          aria-label={chatOpen ? "Close WhatsApp chat" : "Open WhatsApp chat"}
          className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white ring-[3px] ring-white shadow-[0_14px_34px_-6px_rgba(16,28,53,0.45)] transition-transform hover:scale-105 hover:bg-[#1ebe5d]"
        >
          <WhatsAppIcon size={28} />
          <span className="sr-only">WhatsApp Enquiry Chat</span>
          <span
            className="absolute right-0.5 top-0.5 h-3 w-3 rounded-full bg-[#128C7E] ring-2 ring-white"
            aria-hidden="true"
          />
        </button>
      </div>
    </div>
  );
}
