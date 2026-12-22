"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { X } from "lucide-react";
import ModalDialog from "@/components/ui/ModalDialog";
import StepForm from "./StepForm";
import { quickForm } from "@/lib/forms";
import { captureAttribution } from "@/lib/leads";
import WhatsAppLink from "@/components/privacy/WhatsAppLink";
import { site } from "@/lib/site";

type EnquiryContextValue = { open: (note?: string) => void };
const EnquiryCtx = createContext<EnquiryContextValue>({ open: () => {} });
export const useEnquiry = () => useContext(EnquiryCtx);

export default function EnquiryProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [note, setNote] = useState("");
  const [formKey, setFormKey] = useState(0);

  useEffect(() => {
    captureAttribution();
  }, []);

  const open = useCallback((initialNote?: string) => {
    setNote(initialNote ?? "");
    setFormKey((k) => k + 1);
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <EnquiryCtx.Provider value={{ open }}>
      {children}
      <ModalDialog
        open={isOpen}
        onClose={close}
        ariaLabelledBy="enquiry-title"
        className="m-auto w-[calc(100%-2rem)] max-w-[480px] rounded-2xl p-0 shadow-2xl backdrop:bg-navy-deep/55 max-sm:mb-0 max-sm:mt-auto max-sm:w-full max-sm:max-w-none max-sm:rounded-b-none"
      >
        {isOpen && (
          <div className="max-h-[90vh] overflow-y-auto p-6 sm:p-8">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <h2 id="enquiry-title" className="text-xl font-bold">Get personalised guidance</h2>
                <p className="mt-1 text-sm text-slate">
                  Share your study goals and our advisor will reach out. Prefer chat?{" "}
                  <WhatsAppLink location="enquiry_modal" className="font-medium text-emerald-deep underline underline-offset-2">
                    WhatsApp us
                  </WhatsAppLink>{" "}
                  or call{" "}
                  <a className="font-medium text-emerald-deep underline underline-offset-2" href={`tel:${site.phoneHref}`}>
                    {site.phone}
                  </a>.
                </p>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="-mr-2 -mt-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-slate hover:bg-mist hover:text-navy"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>
            <StepForm key={formKey} def={quickForm} initial={note ? { note } : undefined} compact onDone={close} />
          </div>
        )}
      </ModalDialog>
    </EnquiryCtx.Provider>
  );
}
