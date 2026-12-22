"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { FormDef, Field, normalizeMobile, resolveLeadType, validateField } from "@/lib/forms";
import { LeadError, saveLead, type LeadSaveResult } from "@/lib/leads";
import { site, whatsappLink } from "@/lib/site";

type Values = Record<string, string>;

export default function StepForm({
  def,
  initial,
  compact = false,
  onDone,
}: {
  def: FormDef;
  initial?: Values;
  compact?: boolean;
  onDone?: () => void;
}) {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const startedRef = useRef(false);
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<Values>(initial ?? {});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [consent, setConsent] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [consentError, setConsentError] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [formError, setFormError] = useState("");
  const [saveResult, setSaveResult] = useState<LeadSaveResult | null>(null);

  const last = step === def.steps.length - 1;
  const multi = def.steps.length > 1;
  const current = def.steps[step];

  const set = (name: string, v: string) => {
    if (!startedRef.current) {
      startedRef.current = true;
      trackEvent("enquiry_form_started", { form: def.submitLabel });
    }
    setValues((s) => ({ ...s, [name]: v }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: "" }));
  };

  function validateStep(): boolean {
    const next: Record<string, string> = {};
    current.fields.forEach((f) => {
      const m = validateField(f, values[f.name]);
      if (m) next[f.name] = m;
    });
    let cErr = "";
    if (last && !consent) cErr = "Please tick this box so we can contact you about your enquiry.";
    setErrors(next);
    setConsentError(cErr);
    const firstBad = current.fields.find((f) => next[f.name])?.name;
    if (firstBad) formRef.current?.querySelector<HTMLElement>(`[name="${firstBad}"], [data-field="${firstBad}"]`)?.focus();
    else if (cErr) formRef.current?.querySelector<HTMLElement>('[name="consent"]')?.focus();
    return !firstBad && !cErr;
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!validateStep()) return;
    if (!last) {
      setStep(step + 1);
      requestAnimationFrame(() => formRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" }));
      return;
    }
    // Honeypot: real people never see or fill this field.
    const hp = (formRef.current?.elements.namedItem("company_site") as HTMLInputElement | null)?.value;
    const data: Values = {};
    Object.entries(values).forEach(([k, v]) => {
      if (v) data[k] = k === "mobile" ? normalizeMobile(v) : v.trim();
    });
    setStatus("submitting");
    setFormError("");
    if (hp) {
      setStatus("success");
      return;
    }
    try {
      const type = resolveLeadType(def, values);
      const saved = await saveLead({ type, data, consent: { marketing } });
      trackEvent("enquiry_form_submitted", { type });
      setSaveResult(saved);
      setStatus("success");
    } catch (err) {
      setFormError(err instanceof LeadError ? err.message : "Something went wrong. Please try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    const isPersisted = Boolean(saveResult?.persisted);
    const waText = `Hi ${site.name}, I submitted an enquiry (${values.fullName || ""}${values.interest ? ` · ${values.interest}` : ""}${values.destination ? ` · ${values.destination}` : ""}).`;
    return (
      <div role="status" className="py-4">
        <div
          className={`mb-4 flex h-11 w-11 items-center justify-center rounded-full ${
            isPersisted ? "bg-emerald-tint text-emerald-deep" : "bg-gold-tint text-[var(--color-amber-ink)]"
          }`}
        >
          <Check size={22} aria-hidden="true" />
        </div>
        {isPersisted ? (
          <>
            <h3 className="text-xl font-bold text-navy">{def.successTitle}</h3>
            <p className="mt-2 max-w-[52ch] text-[15px] leading-relaxed text-slate">{def.successBody}</p>
            {saveResult?.lead && (
              <p className="mt-4 text-sm text-slate">
                Your reference: <span className="font-semibold text-ink">{saveResult.lead.id}</span>
              </p>
            )}
          </>
        ) : (
          <>
            <h3 className="text-xl font-bold text-navy">Validated — direct advisor channel ready</h3>
            <p className="mt-2 max-w-[54ch] text-[15px] leading-relaxed text-slate">
              Your details were checked by our server, but permanent database or CRM storage is not yet enabled in this environment, so this submission was not stored on a remote CRM.
            </p>
            <div className="mt-4 rounded-xl border border-gold/40 bg-gold-tint p-4 text-sm text-ink">
              To reach an advisor right away, send your enquiry directly on WhatsApp ({site.phone}) or email{" "}
              <a href={`mailto:${site.email}`} className="font-semibold text-navy underline">
                {site.email}
              </a>.
            </div>
            <div className="mt-4">
              <a
                href={whatsappLink(waText)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Send details via WhatsApp
              </a>
            </div>
          </>
        )}
        <div className="mt-5 flex flex-wrap gap-3">
          {onDone && (
            <button type="button" onClick={onDone} className="btn btn-primary">Close</button>
          )}
          <Link href="/courses" className="btn btn-secondary">Explore courses</Link>
        </div>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={submit} noValidate aria-label={multi ? current.title : def.submitLabel}>
      {multi && (
        <div className="mb-6">
          <ol className="flex items-center gap-2" aria-label="Form progress">
            {def.steps.map((s, i) => (
              <li key={s.title} className="flex flex-1 items-center gap-2" aria-current={i === step ? "step" : undefined}>
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                    i < step ? "bg-emerald text-white" : i === step ? "bg-navy text-white" : "bg-mist text-slate"
                  }`}
                >
                  {i < step ? <Check size={14} aria-hidden="true" /> : i + 1}
                </span>
                <span className={`hidden text-sm sm:inline ${i === step ? "font-semibold text-navy" : "text-slate"}`}>{s.title}</span>
                {i < def.steps.length - 1 && <span className={`h-px flex-1 ${i < step ? "bg-emerald" : "bg-line"}`} />}
              </li>
            ))}
          </ol>
          <p className="mt-3 text-sm text-slate sm:hidden">Step {step + 1} of {def.steps.length}: {current.title}</p>
        </div>
      )}

      {current.description && <p className="mb-5 text-[15px] text-slate">{current.description}</p>}

      <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
        {current.fields.map((f) => (
          <div key={f.name} className={f.half ? "" : "sm:col-span-2"}>
            <FieldInput f={f} id={`${uid}-${f.name}`} value={values[f.name] ?? ""} error={errors[f.name]} onChange={(v) => set(f.name, v)} compact={compact} />
          </div>
        ))}

        {last && (
          <div className="space-y-3 sm:col-span-2">
            <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
              <label>Leave this empty<input name="company_site" tabIndex={-1} autoComplete="off" /></label>
            </div>
            <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-ink">
              <input
                type="checkbox"
                name="consent"
                checked={consent}
                aria-invalid={!!consentError}
                aria-describedby={consentError ? `${uid}-consent-err` : undefined}
                onChange={(e) => { setConsent(e.target.checked); if (e.target.checked) setConsentError(""); }}
                className="mt-0.5 h-5 w-5 shrink-0 accent-[#238B68]"
              />
              <span>
                {def.consentLabel.includes("Privacy Policy") ? (
                  <>
                    {def.consentLabel.split("Privacy Policy")[0]}
                    <Link href="/privacy-policy" target="_blank" className="font-medium text-emerald-deep underline underline-offset-2">Privacy Policy</Link>
                    {def.consentLabel.split("Privacy Policy")[1]}
                  </>
                ) : def.consentLabel}
              </span>
            </label>
            {consentError && <p id={`${uid}-consent-err`} className="text-sm text-danger">{consentError}</p>}
            {def.marketingLabel && (
              <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-slate">
                <input type="checkbox" checked={marketing} onChange={(e) => setMarketing(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-[#238B68]" />
                <span>{def.marketingLabel}</span>
              </label>
            )}
            <p className="text-xs text-slate">
              We do not verify your number with an OTP yet. Verification will be added in a later phase.
            </p>
          </div>
        )}
      </div>

      {formError && (
        <p role="alert" className="mt-5 rounded-lg border border-danger/30 bg-danger/5 px-4 py-3 text-sm text-danger">{formError}</p>
      )}

      <div className="mt-7 flex items-center gap-3">
        {step > 0 && (
          <button type="button" className="btn btn-secondary" onClick={() => setStep(step - 1)}>Back</button>
        )}
        <button type="submit" className="btn btn-primary" disabled={status === "submitting"}>
          {status === "submitting" ? "Sending…" : last ? def.submitLabel : "Continue"}
        </button>
      </div>
    </form>
  );
}

function FieldInput({ f, id, value, error, onChange, compact }: { f: Field; id: string; value: string; error?: string; onChange: (v: string) => void; compact: boolean }) {
  const errId = `${id}-err`;
  const helpId = `${id}-help`;
  const describedBy = [error ? errId : "", f.help ? helpId : ""].filter(Boolean).join(" ") || undefined;
  const common = {
    id, name: f.name, value, "aria-invalid": !!error, "aria-describedby": describedBy,
    autoComplete: f.autoComplete, placeholder: f.placeholder,
  };
  return (
    <div>
      {f.type === "choice" ? (
        <fieldset aria-describedby={describedBy}>
          <legend className="field-label">{f.label}{f.required && <span className="text-danger" aria-hidden="true"> *</span>}</legend>
          <div className="flex flex-wrap gap-2" role="radiogroup">
            {f.options!.map((o, i) => (
              <label key={o} className={`chip ${value === o ? "!border-navy !bg-navy !text-white" : ""} has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-emerald`}>
                <input type="radio" name={f.name} data-field={i === 0 ? f.name : undefined} value={o} checked={value === o} onChange={() => onChange(o)} className="sr-only" />
                {o}
              </label>
            ))}
          </div>
        </fieldset>
      ) : (
        <>
          <label htmlFor={id} className="field-label">
            {f.label}{f.required && <span className="text-danger" aria-hidden="true"> *</span>}
          </label>
          {f.type === "select" ? (
            <div className="relative">
              <select {...common} onChange={(e) => onChange(e.target.value)} className="field-input appearance-none pr-10">
                <option value="">Select</option>
                {f.options!.map((o) => <option key={o}>{o}</option>)}
              </select>
              <ChevronDown size={16} className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-slate" aria-hidden="true" />
            </div>
          ) : f.type === "textarea" ? (
            <textarea {...common} rows={compact ? 3 : 4} onChange={(e) => onChange(e.target.value)} className="field-input py-2.5" />
          ) : (
            <input {...common} type={f.type === "tel" ? "tel" : f.type === "url" ? "text" : f.type} inputMode={f.type === "tel" ? "tel" : f.type === "email" ? "email" : undefined} onChange={(e) => onChange(e.target.value)} className="field-input" />
          )}
        </>
      )}
      {f.help && !error && <p id={helpId} className="mt-1.5 text-xs text-slate">{f.help}</p>}
      {error && <p id={errId} className="mt-1.5 text-sm text-danger">{error}</p>}
    </div>
  );
}
