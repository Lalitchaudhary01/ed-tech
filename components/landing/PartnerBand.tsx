"use client";

import { useRef, useState } from "react";
import ModalDialog from "@/components/ui/ModalDialog";
import { trackEvent } from "@/lib/analytics";
import { site } from "@/lib/site";
import { PARTNER_LISTING_SAMPLES } from "@/lib/data/landing";
import {
  normalizeMobile,
  validateEmail,
  validateIndianMobile,
  validateMinLength,
  validateRequired,
} from "@/lib/forms";
import { LeadError, saveLead, type Lead } from "@/lib/leads";

type FieldKey = "inst" | "name" | "role" | "email" | "mobile" | "type";

const rules: Record<FieldKey, (v: string) => string> = {
  inst: (v) => validateMinLength(v, 3, "Enter your institution name."),
  name: (v) => validateMinLength(v, 2, "Enter your name."),
  role: (v) => validateMinLength(v, 2, "Enter your role."),
  email: (v) => validateEmail(v, "Enter your work email."),
  mobile: validateIndianMobile,
  type: (v) => validateRequired(v),
};

const EMPTY = { inst: "", name: "", role: "", email: "", mobile: "", type: "", msg: "" };

const CloseIcon = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

export default function PartnerBand() {
  const [listingsOpen, setListingsOpen] = useState(false);
  const [partnerOpen, setPartnerOpen] = useState(false);
  const doneRef = useRef<HTMLDivElement>(null);

  const [v, setV] = useState(EMPTY);
  const [touched, setTouched] = useState<Partial<Record<FieldKey, boolean>>>({});
  const [consent, setConsent] = useState(false);
  const [consentBad, setConsentBad] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");
  const [lead, setLead] = useState<Lead | null>(null);

  const handlePartnerClose = () => {
    setPartnerOpen(false);
    if (status === "done") {
      setV(EMPTY);
      setTouched({});
      setConsent(false);
      setConsentBad(false);
      setStatus("idle");
      setLead(null);
    }
  };

  const err = (k: FieldKey) => (touched[k] ? rules[k](v[k]) : "");
  const startedRef = useRef(false);
  const set = (k: keyof typeof EMPTY, val: string) => {
    if (!startedRef.current) {
      startedRef.current = true;
      trackEvent("enquiry_form_started", { form: "institution_partner" });
    }
    setV((p) => ({ ...p, [k]: val }));
  };
  const bind = (k: FieldKey) => ({
    id: `p-${k}`,
    name: k,
    value: v[k],
    "aria-invalid": err(k) ? (true as const) : (false as const),
    onBlur: () => setTouched((t) => ({ ...t, [k]: true })),
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => set(k, e.target.value),
  });

  const renderField = (k: FieldKey, label: string, el: React.ReactNode) => (
    <div className={`fld${err(k) ? " bad" : ""}`} data-f={k}>
      <label htmlFor={`p-${k}`}>{label}</label>
      {el}
      <span className="err" aria-live="polite">{err(k)}</span>
    </div>
  );

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if ((e.currentTarget.elements.namedItem("website") as HTMLInputElement | null)?.value) return;
    setTouched({ inst: true, name: true, role: true, email: true, mobile: true, type: true });
    setConsentBad(!consent);
    const bad = (Object.keys(rules) as FieldKey[]).find((k) => rules[k](v[k]));
    if (bad || !consent) {
      requestAnimationFrame(() => document.getElementById(bad ? `p-${bad}` : "p-consent")?.focus());
      return;
    }
    setStatus("sending");
    setError("");
    try {
      const saved = await saveLead({
        type: "institution",
        consent: { marketing: false },
        data: {
          institution: v.inst.trim(),
          fullName: v.name.trim(),
          designation: v.role.trim(),
          email: v.email.trim(),
          mobile: normalizeMobile(v.mobile),
          institutionType: v.type,
          ...(v.msg.trim() ? { message: v.msg.trim() } : {}),
        },
      });
      setLead(saved.lead);
      trackEvent("enquiry_form_submitted", { type: "institution" });
      setStatus("done");
      requestAnimationFrame(() => doneRef.current?.focus());
    } catch (x) {
      setError(x instanceof LeadError ? x.message : "Something went wrong. Please try again.");
      setStatus("idle");
    }
  }

  return (
    <>
      <section className="band" id="partners" style={{ paddingBlock: 96 }}>
        <div className="dw">
          <div>
            <h2>Run an institution? Be found by people who are comparing.</h2>
            <p className="sub">
              Students and working professionals use {site.name} to shortlist programmes. Tell us about yours and we will talk through how a partnership could work.
            </p>
            <div className="cta">
              <button className="dbtn w2" type="button" onClick={() => setPartnerOpen(true)}>
                Partner with us
              </button>
              <button className="dbtn g2" type="button" onClick={() => setListingsOpen(true)}>
                How listings work
              </button>
            </div>
          </div>
          <div className="lst" aria-label="How listings appear (sample)">
            {PARTNER_LISTING_SAMPLES.map((sample) => (
              <div key={sample.title} className="lc">
                <div className="top">
                  <span className={`pill${sample.isPartner ? " ok" : ""}`}>{sample.badge}</span>
                  <span>{sample.level}</span>
                </div>
                <b>{sample.title}</b>
                <small>{sample.institution}</small>
              </div>
            ))}
            <p className="note">Sample listings. The partner label is shown only for confirmed partners.</p>
          </div>
        </div>
      </section>

      <ModalDialog open={listingsOpen} onClose={() => setListingsOpen(false)} ariaLabelledBy="dl-t" className="dlg">
        <div className="dlg-in">
          <button className="dlg-x" type="button" aria-label="Close" onClick={() => setListingsOpen(false)}>
            {CloseIcon}
          </button>
          <h2 id="dl-t">How listings work</h2>
          <p className="sub" style={{ marginTop: 12, fontSize: 16.5 }}>
            Every institution on {site.name} appears in one of two ways. Students always see which one.
          </p>
          <div className="lk">
            <div>
              <span className="pill">Information listing</span>
              <p>Shows programme details we have been able to verify. Fees, rankings and placement figures appear only once they are verified.</p>
            </div>
            <div>
              <span className="pill ok">Official Partner</span>
              <p>Used only where a partnership is confirmed. A partner can keep its programme details current and receive enquiries from students who ask about it.</p>
            </div>
          </div>
          <p className="lk-n">
            Partnership does not change how we explain eligibility or compare options, and we never promise admission on an institution&rsquo;s behalf.
          </p>
          <h3 className="lk-h">How to get listed</h3>
          <ol className="lk-s">
            <li><span><b>Send an enquiry.</b> Tell us about your institution and programmes.</span></li>
            <li><span><b>We confirm the details.</b> A member of our team gets in touch to go through them.</span></li>
            <li><span><b>Your listing goes live.</b> It is labelled clearly, as above.</span></li>
          </ol>
          <div className="dlg-f">
            <button
              className="dbtn p"
              type="button"
              onClick={() => {
                setListingsOpen(false);
                setPartnerOpen(true);
              }}
            >
              Send a partnership enquiry
            </button>
            <button className="dbtn" type="button" onClick={() => setListingsOpen(false)}>
              Close
            </button>
          </div>
        </div>
      </ModalDialog>

      <ModalDialog open={partnerOpen} onClose={handlePartnerClose} ariaLabelledBy="dp-t" className="dlg">
        <div className="dlg-in">
          <button className="dlg-x" type="button" aria-label="Close" onClick={handlePartnerClose}>
            {CloseIcon}
          </button>
          {status === "done" && lead ? (
            <div className="done show" role="status" tabIndex={-1} ref={doneRef}>
              <div className="tick" aria-hidden="true" />
              <h3 id="dp-t">Thank you, {v.name.trim().split(/\s+/)[0]}.</h3>
              <p>
                Our partnerships team will contact you about {v.inst.trim()} at {v.email.trim()}.
              </p>
              <p className="ref">
                Reference <b>{lead.id}</b>
              </p>
              <p style={{ marginTop: 12, fontSize: 13, color: "var(--slate)" }}>
                Submitted via /api/leads. Configure LEAD_WEBHOOK_URL to route enquiries directly to your CRM or team inbox.
              </p>
              <div className="dlg-f">
                <button className="dbtn" type="button" onClick={handlePartnerClose}>
                  Close
                </button>
              </div>
            </div>
          ) : (
            <div>
              <h2 id="dp-t">Partner with us</h2>
              <p className="sub" style={{ marginTop: 12, fontSize: 16.5 }}>
                Tell us about your institution. Our partnerships team will get in touch.
              </p>
              <form onSubmit={submit} noValidate>
                {renderField("inst", "Institution name", <input {...bind("inst")} autoComplete="organization" />)}
                <div className="two">
                  {renderField("name", "Your name", <input {...bind("name")} autoComplete="name" />)}
                  {renderField(
                    "role",
                    "Your role",
                    <input {...bind("role")} autoComplete="organization-title" placeholder="For example, Admissions head" />,
                  )}
                </div>
                <div className="two">
                  {renderField("email", "Work email", <input {...bind("email")} type="email" autoComplete="email" />)}
                  {renderField(
                    "mobile",
                    "Mobile number",
                    <input {...bind("mobile")} inputMode="tel" autoComplete="tel" placeholder="98765 43210" />,
                  )}
                </div>
                {renderField(
                  "type",
                  "Type of institution",
                  <select {...bind("type")}>
                    <option value="">Choose one</option>
                    <option>University</option>
                    <option>College</option>
                    <option>Online or distance provider</option>
                    <option>Training institute</option>
                  </select>,
                )}
                <div className="fld">
                  <label htmlFor="p-msg">
                    Anything we should know <span style={{ fontWeight: 400, color: "var(--slate)" }}>(optional)</span>
                  </label>
                  <textarea id="p-msg" name="msg" rows={3} value={v.msg} onChange={(e) => set("msg", e.target.value)} />
                </div>
                <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                <label className={`consent${consentBad ? " bad" : ""}`}>
                  <input
                    type="checkbox"
                    id="p-consent"
                    checked={consent}
                    onChange={(e) => {
                      setConsent(e.target.checked);
                      if (e.target.checked) setConsentBad(false);
                    }}
                  />
                  <span>I agree to be contacted by {site.name} about a partnership. I can withdraw this at any time.</span>
                </label>
                {error && (
                  <p role="alert" style={{ marginBottom: 12, fontSize: 13.5, color: "var(--danger)" }}>
                    {error}
                  </p>
                )}
                <button className="dbtn p" type="submit" style={{ width: "100%", padding: 16 }} disabled={status === "sending"}>
                  {status === "sending" ? "Sending" : "Send enquiry"}
                </button>
              </form>
            </div>
          )}
        </div>
      </ModalDialog>
    </>
  );
}
