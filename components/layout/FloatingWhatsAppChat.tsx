"use client";

import { useEffect, useState } from "react";
import { PhoneCall, Send, X } from "lucide-react";
import { useEnquiry } from "@/components/forms/EnquiryProvider";
import { Mark } from "@/components/ui/Logo";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { trackEvent } from "@/lib/analytics";
import { site, whatsappLink } from "@/lib/site";

const QUICK_PROMPTS = [
  "Course options after Class 12",
  "MBA / Online MBA guidance",
  "University eligibility & fees",
] as const;

export default function FloatingWhatsAppChat() {
  const { open: openEnquiryModal } = useEnquiry();
  const [chatOpen, setChatOpen] = useState(false);
  const [message, setMessage] = useState("Hi Yuktaro team, I would like career and admissions guidance.");

  useEffect(() => {
    if (!chatOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setChatOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [chatOpen]);

  const handleSend = () => {
    trackEvent("whatsapp_cta_clicked", { location: "floating_chat_box" });
  };

  return (
    <div className="fixed bottom-20 right-4 z-40 flex flex-col items-end gap-3 lg:bottom-6 lg:right-6">
      {chatOpen && (
        <div
          role="dialog"
          aria-label="WhatsApp chat box"
          className="w-[min(22rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-line bg-white shadow-[0_24px_56px_-18px_rgba(15,42,67,0.38)]"
        >
          <div className="flex items-center justify-between gap-3 bg-navy-deep px-4 py-3.5 text-white">
            <div className="flex items-center gap-2.5">
              <Mark size={28} className="shrink-0 ring-1 ring-white/20 rounded-[8px]" />
              <div>
                <p className="text-sm font-semibold leading-tight">{site.name} WhatsApp Desk</p>
                <p className="mt-0.5 flex items-center gap-1.5 text-[11.5px] text-white/75">
                  <span className="inline-block h-2 w-2 rounded-full bg-[#4fcb9f]" aria-hidden="true" />
                  {site.phone} · Active {site.hours}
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

          <div className="space-y-3 bg-mist/70 p-4">
            <div className="rounded-xl rounded-tl-sm border border-line bg-white p-3 text-[13.5px] leading-relaxed text-ink shadow-xs">
              Hello! Ask about courses, colleges, eligibility, or study formats. Your message opens directly in WhatsApp with our team.
            </div>

            <div>
              <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate">
                Quick topics
              </p>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => setMessage(`Hi ${site.name}, I would like help with: ${prompt}.`)}
                    className="rounded-full border border-line bg-white px-2.5 py-1 text-xs font-medium text-navy transition-colors hover:border-emerald-deep hover:text-emerald-deep"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="floating-wa-msg" className="sr-only">
                Your WhatsApp message
              </label>
              <textarea
                id="floating-wa-msg"
                rows={2}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type your question here..."
                className="field-input !min-h-[68px] py-2 text-[13.5px]"
              />
            </div>

            <a
              href={whatsappLink(message.trim() || `Hi ${site.name}, I would like career guidance.`)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleSend}
              className="btn btn-primary w-full !min-h-10 text-sm"
            >
              <Send size={15} aria-hidden="true" />
              Chat on WhatsApp
            </a>

            <button
              type="button"
              onClick={() => {
                setChatOpen(false);
                openEnquiryModal(message.trim() || undefined);
              }}
              className="flex w-full items-center justify-center gap-1.5 py-1 text-xs font-medium text-navy hover:text-emerald-deep"
            >
              <PhoneCall size={13} aria-hidden="true" />
              Prefer a callback? Request here
            </button>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setChatOpen((prev) => !prev)}
        aria-expanded={chatOpen}
        aria-label={chatOpen ? "Close WhatsApp chat" : "Open WhatsApp chat"}
        title="Chat on WhatsApp"
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white ring-[3px] ring-white shadow-[0_14px_34px_-6px_rgba(15,42,67,0.45)] transition-transform hover:scale-105 hover:bg-[#1ebe5d]"
      >
        <WhatsAppIcon size={28} />
        <span className="absolute right-0.5 top-0.5 h-3 w-3 rounded-full bg-[#128C7E] ring-2 ring-white" aria-hidden="true" />
      </button>
    </div>
  );
}
