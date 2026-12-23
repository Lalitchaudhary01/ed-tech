import { disciplines } from "./data/categories";
import type { LeadType } from "./leads";

export type Field = {
  name: string;
  label: string;
  type: "text" | "tel" | "email" | "url" | "select" | "choice" | "textarea";
  options?: string[];
  required?: boolean;
  placeholder?: string;
  help?: string;
  half?: boolean;
  autoComplete?: string;
};
export type Step = { title: string; description: string; fields: Field[] };
export type FormDef = {
  steps: Step[];
  leadType: LeadType | "byAudience";
  submitLabel: string;
  consentLabel: string;
  marketingLabel?: string;
  successTitle: string;
  successBody: string;
};

export const MOBILE_RE = /^(?:\+91|91|0)?[6-9]\d{9}$/;
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const normalizeMobile = (v: string) => v.replace(/[\s\-()]/g, "");

export function validateIndianMobile(raw: string): string {
  const c = normalizeMobile(raw);
  if (!c) return "Enter your mobile number.";
  if (!MOBILE_RE.test(c)) return "Enter a valid 10 digit Indian mobile number.";
  return "";
}

export function validateEmail(raw: string, requiredMessage = "Enter your email address."): string {
  const trimmed = raw.trim();
  if (!trimmed) return requiredMessage;
  if (!EMAIL_RE.test(trimmed)) return "Enter a valid email address.";
  return "";
}

export function validateMinLength(raw: string, min: number, message: string): string {
  return raw.trim().length < min ? message : "";
}

export function validateRequired(raw: string, message = "Choose one."): string {
  return !raw ? message : "";
}

export function validateField(f: Field, raw: string | undefined): string | undefined {
  const v = (raw ?? "").trim();
  if (!v) return f.required ? requiredMessage(f) : undefined;
  if (f.type === "tel" && !MOBILE_RE.test(normalizeMobile(v)))
    return "Enter a 10-digit Indian mobile number starting with 6, 7, 8 or 9.";
  if (f.type === "email" && !EMAIL_RE.test(v)) return "Enter a valid email address, like name@example.com.";
  if (f.type === "url" && !/^(https?:\/\/)?[^\s.]+\.[^\s]{2,}$/.test(v)) return "Enter a valid website address.";
  if (f.name === "fullName" && v.length < 2) return "Enter your full name.";
  return undefined;
}

function requiredMessage(f: Field) {
  if (f.type === "select" || f.type === "choice") return `Choose ${f.label.toLowerCase()}.`;
  return `Enter ${f.label.toLowerCase()}.`;
}

const thisYear = new Date().getFullYear();
const years = Array.from({ length: 12 }, (_, i) => String(thisYear + 1 - i));
const interests = [...disciplines.map((d) => d.name), "Not sure yet"];

export const studentForm: FormDef = {
  leadType: "student",
  submitLabel: "Request a callback",
  consentLabel: "I have read the Privacy Policy and agree to be contacted about this enquiry by call, WhatsApp or email.",
  marketingLabel: "Send me occasional guidance updates and admission alerts. I can opt out at any time.",
  successTitle: "Thank you. Your enquiry is in.",
  successBody: "A counsellor will contact you at your preferred time. Counselling helps you make informed choices. It does not guarantee admission.",
  steps: [
    { title: "About you", description: "Tell us where you are in your education.", fields: [
      { name: "fullName", label: "Full name", type: "text", required: true, autoComplete: "name" },
      { name: "qualification", label: "Current qualification", type: "select", required: true,
        options: ["Class 10", "Class 12", "Diploma", "Graduate", "Postgraduate", "Other"] },
      { name: "yearOfPassing", label: "Year of passing", type: "select", required: true, options: years, help: "Choose the expected year if you have not passed yet." },
    ] },
    { title: "Preferences", description: "Rough ideas are fine. We will refine them together.", fields: [
      { name: "interest", label: "Interested course or field", type: "select", required: true, options: interests },
      { name: "studyMode", label: "Preferred study mode", type: "choice", required: true, options: ["On-campus", "Online", "Distance", "Not sure"] },
      { name: "location", label: "Preferred location", type: "text", placeholder: "City, state, or Anywhere in India", required: true, half: true },
      { name: "budget", label: "Budget range (optional)", type: "select", half: true,
        options: ["Under ₹1 lakh a year", "₹1 to 3 lakh a year", "₹3 to 6 lakh a year", "Above ₹6 lakh a year", "Prefer not to say"],
        help: "Helps us suggest options that are realistic. You can skip it." },
      { name: "callbackTime", label: "Preferred callback time (optional)", type: "select",
        options: ["Morning (9 am to 12 pm)", "Afternoon (12 pm to 4 pm)", "Evening (4 pm to 8 pm)", "Any time"] },
    ] },
    { title: "Contact", description: "How should we reach you?", fields: [
      { name: "mobile", label: "Mobile number", type: "tel", required: true, placeholder: "98765 43210", autoComplete: "tel", half: true },
      { name: "email", label: "Email address", type: "email", required: true, placeholder: "name@example.com", autoComplete: "email", half: true },
      { name: "destination", label: "Preferred state or city in India", type: "select", required: true,
        options: ["Any state in India", "Delhi NCR", "Maharashtra", "Karnataka", "Tamil Nadu", "Uttar Pradesh", "Telangana", "Gujarat", "Rajasthan", "West Bengal", "Other Indian state"] },
    ] },
  ],
};

export const professionalForm: FormDef = {
  leadType: "professional",
  submitLabel: "Request a callback",
  consentLabel: "I have read the Privacy Policy and agree to be contacted about this enquiry by call, WhatsApp or email.",
  marketingLabel: "Send me occasional career and programme updates. I can opt out at any time.",
  successTitle: "Thank you. We have your details.",
  successBody: "A counsellor will contact you to discuss your goals and options. Guidance does not guarantee admission, employment or a salary increase.",
  steps: [
    { title: "Contact", description: "Start with how to reach you.", fields: [
      { name: "fullName", label: "Full name", type: "text", required: true, autoComplete: "name" },
      { name: "mobile", label: "Mobile number", type: "tel", required: true, placeholder: "98765 43210", autoComplete: "tel", half: true },
      { name: "email", label: "Email", type: "email", required: true, placeholder: "name@example.com", autoComplete: "email", half: true },
    ] },
    { title: "Your work", description: "A little about your background.", fields: [
      { name: "jobTitle", label: "Current job title", type: "text", required: true, half: true, autoComplete: "organization-title" },
      { name: "industry", label: "Industry", type: "select", required: true, half: true,
        options: ["IT and software", "Banking and finance", "Healthcare", "Manufacturing", "Education", "Retail and e-commerce", "Consulting", "Government and public sector", "Other"] },
      { name: "experience", label: "Total work experience", type: "select", required: true, half: true, options: ["0 to 2 years", "3 to 5 years", "6 to 10 years", "More than 10 years"] },
      { name: "qualification", label: "Highest qualification", type: "select", required: true, half: true,
        options: ["Diploma", "Bachelor's degree", "Master's degree", "Doctorate", "Other"] },
    ] },
    { title: "Your goals", description: "What would a good outcome look like?", fields: [
      { name: "objective", label: "Career objective", type: "select", required: true,
        options: ["Grow in my current field", "Switch careers", "Pursue higher education", "Upskill", "Move into leadership", "Other"] },
      { name: "programme", label: "Programme interest", type: "select", required: true,
        options: ["MBA", "Executive MBA", "Postgraduate degree", "Online degree", "Certification", "Not sure yet"] },
      { name: "learningMode", label: "Preferred learning mode", type: "choice", required: true, options: ["Online", "Weekend", "On-campus", "Flexible", "Not sure"] },
      { name: "timeline", label: "Preferred start timeline", type: "select", required: true, half: true,
        options: ["Immediately", "Within 3 months", "In 3 to 6 months", "Just exploring"] },
    ] },
  ],
};

export const institutionForm: FormDef = {
  leadType: "institution",
  submitLabel: "Send partnership enquiry",
  consentLabel: "I agree to be contacted about this partnership enquiry and have read the Privacy Policy.",
  successTitle: "Thank you. Your enquiry has been received.",
  successBody: "Our partnerships team will review the details and respond to the official email provided.",
  steps: [
    { title: "Institution", description: "Tell us about your institution.", fields: [
      { name: "institution", label: "Institution name", type: "text", required: true },
      { name: "website", label: "Institution website (optional)", type: "url", placeholder: "www.example.edu.in", half: true },
      { name: "cityState", label: "City and state", type: "text", required: true, placeholder: "Pune, Maharashtra", half: true },
    ] },
    { title: "Contact", description: "Who should we speak with?", fields: [
      { name: "fullName", label: "Contact person", type: "text", required: true, half: true, autoComplete: "name" },
      { name: "designation", label: "Designation", type: "text", required: true, half: true, autoComplete: "organization-title" },
      { name: "email", label: "Official email", type: "email", required: true, half: true, autoComplete: "email" },
      { name: "mobile", label: "Phone", type: "tel", required: true, half: true, autoComplete: "tel" },
    ] },
    { title: "Partnership", description: "What would you like to achieve?", fields: [
      { name: "programmes", label: "Programmes or departments", type: "text", required: true, placeholder: "e.g. MBA, B.Tech CSE, BCA" },
      { name: "requirement", label: "Partnership requirements", type: "choice", required: true,
        options: ["Student recruitment", "Programme promotion", "Admission support", "Other"] },
      { name: "intake", label: "Expected intake or target (optional)", type: "text", placeholder: "e.g. 120 seats for 2027" },
      { name: "message", label: "Message (optional)", type: "textarea" },
    ] },
  ],
};

export const quickForm: FormDef = {
  leadType: "byAudience",
  submitLabel: "Get Free Guidance",
  consentLabel: "I have read the Privacy Policy and agree to be contacted about this enquiry.",
  successTitle: "Thank you. Your guidance request is submitted.",
  successBody: "An advisor will contact you shortly. Guidance supports informed choices and does not guarantee admission, employment or salary outcomes.",
  steps: [
    { title: "Personalised Guidance", description: "Share your preferences so an advisor can shortlist matching programmes.", fields: [
      { name: "fullName", label: "Full name", type: "text", required: true, half: true, autoComplete: "name" },
      { name: "mobile", label: "Phone number", type: "tel", required: true, half: true, placeholder: "98765 43210", autoComplete: "tel" },
      { name: "email", label: "Email", type: "email", required: true, half: true, placeholder: "name@example.com", autoComplete: "email" },
      { name: "qualification", label: "Current qualification", type: "select", required: true, half: true,
        options: ["Class 10", "Class 12", "Diploma", "Graduate", "Postgraduate", "Working professional"] },
      { name: "interest", label: "Preferred course", type: "select", required: true, half: true,
        options: ["MBA", "BBA", "BCA", "B.Tech", "MCA", "M.Tech", "MSc", "MS", "Executive Programme", "Online Degree", "Other / Not sure yet"] },
      { name: "destination", label: "Preferred state or city", type: "select", required: true, half: true,
        options: ["Any state in India", "Delhi NCR", "Maharashtra", "Karnataka", "Tamil Nadu", "Uttar Pradesh", "Online / Anywhere in India", "Other Indian state"] },
      { name: "note", label: "Additional notes (optional)", type: "textarea", placeholder: "Tell us your goals, target intake or questions" },
    ] },
  ],
};

export const contactForm: FormDef = {
  leadType: "general",
  submitLabel: "Send message",
  consentLabel: "I have read the Privacy Policy and agree to be contacted about this message.",
  successTitle: "Message sent.",
  successBody: "We usually reply within one working day.",
  steps: [
    { title: "Message", description: "", fields: [
      { name: "fullName", label: "Full name", type: "text", required: true, half: true, autoComplete: "name" },
      { name: "mobile", label: "Phone number", type: "tel", required: true, half: true, autoComplete: "tel" },
      { name: "email", label: "Email", type: "email", required: true, half: true, autoComplete: "email" },
      { name: "qualification", label: "Current qualification", type: "select", required: true, half: true,
        options: ["Class 10", "Class 12", "Diploma", "Graduate", "Postgraduate", "Working professional", "Institution representative"] },
      { name: "interest", label: "Preferred course", type: "select", half: true,
        options: ["MBA", "BBA", "BCA", "B.Tech", "MCA", "M.Tech", "MSc", "MS", "Executive Programme", "Not applicable / Other"] },
      { name: "destination", label: "Preferred state in India", type: "select", half: true,
        options: ["Any state in India", "Delhi NCR", "Maharashtra", "Karnataka", "Tamil Nadu", "Uttar Pradesh", "Online / Anywhere in India", "Other Indian state"] },
      { name: "topic", label: "Topic", type: "select", required: true, options: ["Student guidance", "Working professional guidance", "Online / distance degree guidance", "University partnership", "Something else"] },
      { name: "message", label: "Message", type: "textarea", required: true },
    ] },
  ],
};

export function resolveLeadType(def: FormDef, v: Record<string, string>): LeadType {
  if (def.leadType !== "byAudience") return def.leadType;
  return v.qualification === "Working professional" || v.audience === "Working professional"
    ? "professional"
    : "student";
}
