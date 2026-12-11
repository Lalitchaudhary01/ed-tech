"use client";

import { useRef, useState } from "react";
import { MOBILE_RE, normalizeMobile } from "@/lib/forms";
import { LeadError, saveLead, type Lead } from "@/lib/leads";

const STAGES: Record<string, string[]> = {
  "A student": ["Class 10 or below", "Class 11 or 12", "In college or a graduate", "Other"],
  "A parent": ["Child is in Class 10 or below", "Child is in Class 11 or 12", "Child is in college or a graduate", "Other"],
  "A working professional": ["0 to 2 years of work", "3 to 5 years of work", "6 to 10 years of work", "More than 10 years of work"],
};
const AUDIENCE: Record<string, { audience: string; type: "student" | "professional" }> = {
  "A student": { audience: "Student", type: "student" },
  "A parent": { audience: "Parent", type: "student" },
  "A working professional": { audience: "Working professional", type: "professional" },
};

type V = { name: string; mobile: string; who: string; stage: string; city: string; lang: string; time: string };
const EMPTY: V = { name: "", mobile: "", who: "", stage: "", city: "", lang: "", time: "" };

const rules: Record<keyof V, (v: string) => string> = {
  name: (v) => (v.trim().length < 2 ? "Enter your name." : ""),
  mobile: (v) => {
    const c = normalizeMobile(v);
    return !c ? "Enter your mobile number." : !MOBILE_RE.test(c) ? "Enter a valid 10 digit Indian mobile number." : "";
  },
  who: (v) => (!v ? "Choose one." : ""),
  stage: (v) => (!v ? "Choose one." : ""),
  city: (v) => (v.trim().length < 2 ? "Enter your city or state." : ""),
  lang: (v) => (!v ? "Choose one." : ""),
  time: (v) => (!v ? "Choose a time." : ""),
};

export default function CallbackForm() {
  const [v, setV] = useState<V>(EMPTY);
  const [touched, setTouched] = useState<Partial<Record<keyof V, boolean>>>({});
  const [consent, setConsent] = useState(false);
  const [consentBad, setConsentBad] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");
  const [lead, setLead] = useState<Lead | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  const err = (k: keyof V) => (touched[k] ? rules[k](v[k]) : "");
  const set = (k: keyof V, val: string) => {
    setV((p) => ({ ...p, [k]: val, ...(k === "who" ? { stage: "" } : {}) }));
  };
  const touch = (k: keyof V) => setTouched((t) => ({ ...t, [k]: true }));

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const hp = (formRef.current?.elements.namedItem("website") as HTMLInputElement | null)?.value;
    if (hp) return;
    const all = Object.fromEntries((Object.keys(rules) as (keyof V)[]).map((k) => [k, true]));
    setTouched(all);
    setConsentBad(!consent);
    const firstBad = (Object.keys(rules) as (keyof V)[]).find((k) => rules[k](v[k]));
    if (firstBad || !consent) {
      const id = firstBad ? `f-${firstBad}` : "f-consent";
      requestAnimationFrame(() => document.getElementById(id)?.focus());
      return;
    }
    setStatus("sending");
    setError("");
    try {
      const a = AUDIENCE[v.who];
      const saved = await saveLead({
        type: a.type,
        consent: { marketing: false },
        data: {
          fullName: v.name.trim(),
          mobile: normalizeMobile(v.mobile),
          audience: a.audience,
          stage: v.stage,
          cityState: v.city.trim(),
          language: v.lang,
          callTime: v.time,
        },
      });
      setLead(saved);
      setStatus("done");
      requestAnimationFrame(() => doneRef.current?.focus());
    } catch (x) {
      setError(x instanceof LeadError ? x.message : "Something went wrong. Please try again.");
      setStatus("idle");
    }
  }

  if (status === "done" && lead) {
    const first = v.name.trim().split(/\s+/)[0];
    const num = normalizeMobile(v.mobile).slice(-10);
    return (
      <div className="done show" role="status" tabIndex={-1} ref={doneRef}>
        <div className="tick" aria-hidden="true" />
        <h3>Thank you, {first}.</h3>
        <p>
          A counsellor will call you on +91 {num.slice(0, 5)} {num.slice(5)} in the {v.time.toLowerCase()}, in{" "}
          {v.lang === "Another language" ? "the language you prefer" : v.lang}. Counselling does not guarantee admission, a job or a salary.
        </p>
        <p className="ref">Reference <b>{lead.id}</b></p>
        <p style={{ marginTop: 12, fontSize: 13, color: "var(--slate)" }}>
          Prototype note: this enquiry is saved in your browser only. It reaches the team once the backend is connected.
        </p>
      </div>
    );
  }

  const stages = STAGES[v.who];
  const field = (k: keyof V, label: string, el: React.ReactNode, hint?: string) => (
    <div className={`fld${err(k) ? " bad" : ""}`} data-f={k}>
      <label htmlFor={`f-${k}`} id={k === "stage" ? "stageLbl" : undefined}>{label}</label>
      {el}
      {hint && <span className="hint">{hint}</span>}
      <span className="err" aria-live="polite">{err(k)}</span>
    </div>
  );
  const common = (k: keyof V) => ({
    id: `f-${k}`,
    name: k,
    value: v[k],
    "aria-invalid": err(k) ? (true as const) : (false as const),
    onBlur: () => touch(k),
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => set(k, e.target.value),
  });

  return (
    <form id="cform" ref={formRef} onSubmit={submit} noValidate>
      {field("name", "Your name", <input {...common("name")} autoComplete="name" />)}
      {field("mobile", "Mobile number", <input {...common("mobile")} inputMode="tel" autoComplete="tel" placeholder="98765 43210" />, "Indian mobile number, with or without +91.")}
      <div className="two">
        {field("who", "I am", (
          <select {...common("who")}>
            <option value="">Choose one</option>
            {Object.keys(STAGES).map((o) => <option key={o}>{o}</option>)}
          </select>
        ))}
        {field(
          "stage",
          v.who === "A working professional" ? "Work experience" : v.who === "A parent" ? "Your child’s stage" : "Current stage",
          (
            <select {...common("stage")} disabled={!stages}>
              <option value="">{stages ? "Choose one" : "Select “I am” first"}</option>
              {stages?.map((o) => <option key={o}>{o}</option>)}
            </select>
          ),
        )}
      </div>
      {field("city", "City or state", <input {...common("city")} autoComplete="address-level2" placeholder="For example, Lucknow" />)}
      <div className="two">
        {field("lang", "Language for the call", (
          <select {...common("lang")}>
            <option value="">Choose one</option>
            <option>English</option><option>Hindi</option><option>Another language</option>
          </select>
        ))}
        {field("time", "Best time to call", (
          <select {...common("time")}>
            <option value="">Choose one</option>
            <option>Morning</option><option>Afternoon</option><option>Evening</option>
          </select>
        ))}
      </div>
      <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label className={`consent${consentBad ? " bad" : ""}`}>
        <input type="checkbox" id="f-consent" checked={consent} onChange={(e) => { setConsent(e.target.checked); if (e.target.checked) setConsentBad(false); }} />
        <span>I agree to be contacted by Disha about career and admissions guidance. I can withdraw this at any time.</span>
      </label>
      {error && <p role="alert" style={{ marginBottom: 12, fontSize: 13.5, color: "var(--danger)" }}>{error}</p>}
      <button className="dbtn p" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending" : "Request a callback"}
      </button>
    </form>
  );
}
