"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import StepForm from "./StepForm";
import { quickForm } from "@/lib/forms";
import { captureAttribution } from "@/lib/leads";
import { site, whatsappLink } from "@/lib/site";

type Ctx = { open: (note?: string) => void };
const EnquiryCtx = createContext<Ctx>({ open: () => {} });
export const useEnquiry = () => useContext(EnquiryCtx);

export default function EnquiryProvider({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [isOpen, setOpen] = useState(false);
  const [note, setNote] = useState("");
  const [formKey, setFormKey] = useState(0);

  useEffect(() => captureAttribution(), []);

  const open = useCallback((n?: string) => {
    setNote(n ?? "");
    setFormKey((k) => k + 1);
    setOpen(true);
    ref.current?.showModal();
    document.body.style.overflow = "hidden";
  }, []);

  const close = useCallback(() => {
    ref.current?.close();
    setOpen(false);
    document.body.style.overflow = "";
  }, []);

  return (
    <EnquiryCtx.Provider value={{ open }}>
      {children}
      <dialog
        ref={ref}
        onClose={() => { setOpen(false); document.body.style.overflow = ""; }}
        onClick={(e) => { if (e.target === ref.current) close(); }}
        aria-labelledby="enquiry-title"
        className="m-auto w-[calc(100%-2rem)] max-w-[480px] rounded-2xl p-0 shadow-2xl backdrop:bg-navy-deep/55 max-sm:mb-0 max-sm:mt-auto max-sm:w-full max-sm:max-w-none max-sm:rounded-b-none"
      >
        {isOpen && (
          <div className="max-h-[90vh] overflow-y-auto p-6 sm:p-8">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <h2 id="enquiry-title" className="text-xl font-semibold">Talk to a counsellor</h2>
                <p className="mt-1 text-sm text-slate">We will call you back. Prefer to chat?{" "}
                  <a className="font-medium text-emerald-deep underline underline-offset-2" href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp us</a>
                  {" "}or call <a className="font-medium text-emerald-deep underline underline-offset-2" href={`tel:${site.phoneHref}`}>{site.phone}</a>.
                </p>
              </div>
              <button onClick={close} aria-label="Close" className="-mr-2 -mt-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-slate hover:bg-mist hover:text-navy">
                <X size={20} aria-hidden />
              </button>
            </div>
            <StepForm key={formKey} def={quickForm} initial={note ? { note } : undefined} compact onDone={close} />
          </div>
        )}
      </dialog>
    </EnquiryCtx.Provider>
  );
}
