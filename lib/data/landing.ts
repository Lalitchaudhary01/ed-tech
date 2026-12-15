export type ProfileKey = "student" | "pro";

export interface HeroRoutePath {
  d: string;
  offset: number;
  durationMs: number;
}

export interface ShortlistItem {
  code: string;
  level: string;
  mode: string;
  title: string;
  institution: string;
  duration: string;
  status: "ok" | "confirm";
  note?: string;
}

export interface ShortlistProfile {
  key: ProfileKey;
  label: string;
  profile: string;
  items: ShortlistItem[];
}

export interface CounsellorFeature {
  title: string;
  description: string;
}

export interface ChatResultItem {
  title: string;
  status: string;
  needsConfirm?: boolean;
}

export interface FunnelStep {
  title: string;
  description: string;
}

export interface FunnelSampleCard {
  title: string;
  institution: string;
  status: string;
  needsConfirm?: boolean;
}

export interface LedgerRow {
  id: string;
  title: string;
  summary: string;
  example: string;
  highlights: [string, string];
}

export interface CommitmentItem {
  title: string;
  description: string;
}

export interface PartnerListingSample {
  badge: string;
  isPartner: boolean;
  level: string;
  title: string;
  institution: string;
}

export interface LandingFaqItem {
  question: string;
  answer: string;
  defaultOpen?: boolean;
}

export interface ExploreLinkItem {
  href: string;
  label: string;
  description: string;
}

export const HERO_HEADLINES: readonly string[] = [
  "Choose the right course.",
  "Find the right college.",
  "Build your future.",
];

export const HERO_ROUTE_PATHS: readonly HeroRoutePath[] = [
  { d: "M-60 690 C 250 690 330 330 650 360 S 1010 560 1260 190 S 1420 120 1520 150", offset: 0, durationMs: 11000 },
  { d: "M-60 250 C 190 250 250 90 520 110 S 880 270 1130 120 S 1380 40 1520 60", offset: 0.31, durationMs: 13000 },
  { d: "M1500 800 C 1200 800 1080 560 820 600 S 420 700 160 470 S -20 380 -80 400", offset: 0.62, durationMs: 15000 },
  { d: "M-60 520 C 200 520 300 380 520 420 S 800 600 1000 480 S 1300 360 1520 420", offset: 0.93, durationMs: 12000 },
  { d: "M1500 330 C 1250 330 1150 480 930 450 S 600 330 380 400 S 80 560 -80 520", offset: 1.24, durationMs: 14000 },
  { d: "M-60 800 C 260 800 420 640 700 690 S 1100 800 1520 600", offset: 1.55, durationMs: 16000 },
];

export const SHORTLIST_PROFILES: Record<ProfileKey, ShortlistProfile> = {
  student: {
    key: "student",
    label: "Student",
    profile: "Class 12, Commerce. Wants a career in finance and would like to stay in the home state.",
    items: [
      { code: "UG", level: "Undergraduate", mode: "Full-time", title: "B.Com (Finance)", institution: "Riverside University", duration: "3 years", status: "ok" },
      { code: "UG", level: "Undergraduate", mode: "Full-time", title: "BBA", institution: "Lakeview Institute of Management", duration: "3 years", status: "ok" },
      { code: "UG", level: "Undergraduate", mode: "Full-time", title: "BA Economics", institution: "Kestrel College", duration: "3 years", status: "confirm", note: "Confirm Class 12 maths" },
      { code: "UG", level: "Undergraduate", mode: "Full-time", title: "BBA in Banking", institution: "Harbour University", duration: "3 years", status: "ok" },
      { code: "DIP", level: "Diploma", mode: "Full-time", title: "Diploma in Accounting", institution: "Meridian Polytechnic", duration: "1 year", status: "ok" },
      { code: "CRT", level: "Certificate", mode: "Online", title: "Certificate in Financial Markets", institution: "Summit Academy", duration: "6 months", status: "confirm", note: "Counsellor to confirm" },
    ],
  },
  pro: {
    key: "pro",
    label: "Working professional",
    profile: "Five years in operations. Wants to move into management while continuing to work full time.",
    items: [
      { code: "PG", level: "Postgraduate", mode: "Online", title: "MBA (Online)", institution: "Summit Open University", duration: "2 years", status: "ok" },
      { code: "PG", level: "Postgraduate", mode: "Weekend", title: "Executive MBA", institution: "Lakeview Institute of Management", duration: "1 year", status: "confirm", note: "Confirm work experience" },
      { code: "PGD", level: "PG Diploma", mode: "Weekend", title: "PG Diploma in Business Analytics", institution: "Harbour Institute", duration: "12 months", status: "ok" },
      { code: "PG", level: "Postgraduate", mode: "Online", title: "MBA in Operations", institution: "Riverside University", duration: "2 years", status: "ok" },
      { code: "CRT", level: "Certificate", mode: "Online", title: "Certificate in Project Management", institution: "Meridian Academy", duration: "6 months", status: "ok" },
      { code: "PGD", level: "PG Diploma", mode: "Evening", title: "PG Diploma in Supply Chain", institution: "Kestrel Institute", duration: "12 months", status: "confirm", note: "Counsellor to confirm" },
    ],
  },
};

export const PROGRAMME_MODES: readonly string[] = [
  "Undergraduate",
  "Postgraduate",
  "Diploma",
  "Certificate",
  "Online",
  "Weekend",
];

export const COUNSELLOR_FEATURES: readonly CounsellorFeature[] = [
  { title: "Starts with you.", description: "Marks, interests, budget and what your family prefers." },
  { title: "Explains eligibility.", description: "What each programme asks for, and what is still to confirm." },
  { title: "No pressure.", description: "You decide. We help you decide well." },
];

export const CHAT_RESULTS: readonly ChatResultItem[] = [
  { title: "B.Com (Finance)", status: "Meets criteria" },
  { title: "BBA", status: "Meets criteria" },
  { title: "BA Economics", status: "Confirm maths", needsConfirm: true },
];

export const FUNNEL_PROMPT =
  "I finished Class 12 in commerce and want a career in finance. I would like to study in my home state.";

export const FUNNEL_KEYWORDS: readonly { chip: string; match: string }[] = [
  { chip: "Class 12", match: "Class 12" },
  { chip: "Commerce", match: "commerce" },
  { chip: "Finance", match: "finance" },
  { chip: "Home state", match: "home state" },
];

export const FUNNEL_STEPS: readonly FunnelStep[] = [
  { title: "1. Share your profile", description: "In your own words, the way you would tell a relative." },
  { title: "2. We narrow the options", description: "Eligibility and preferences filter the list." },
  { title: "3. Decide with a counsellor", description: "Go through the shortlist together, at your pace." },
];

export const FUNNEL_SAMPLE_CARDS: readonly FunnelSampleCard[] = [
  { title: "B.Com (Finance)", institution: "Riverside University (demo)", status: "Meets criteria" },
  { title: "BBA", institution: "Lakeview Institute (demo)", status: "Meets criteria" },
  { title: "BA Economics", institution: "Kestrel College (demo)", status: "Confirm maths", needsConfirm: true },
];

export const LEDGER_ROWS: readonly LedgerRow[] = [
  {
    id: "m1",
    title: "Course and career direction",
    summary: "Compare options against your marks, interests and goals.",
    example: "Class 12 Commerce, interested in finance, management or law.",
    highlights: ["A short list of programmes, each with a plain reason", "Discussed with you and your parents"],
  },
  {
    id: "m2",
    title: "Eligibility checks",
    summary: "See what each programme asks for before you apply.",
    example: "Minimum marks, entrance exams, work experience.",
    highlights: ["Criteria are confirmed with the institution", "Anything unclear is marked, not guessed"],
  },
  {
    id: "m3",
    title: "University comparison",
    summary: "Mode, duration, location and recognition side by side.",
    example: "Full-time in your city or online alongside a job.",
    highlights: ["Fees and recognition appear only once verified", "Partners are labelled clearly"],
  },
  {
    id: "m4",
    title: "Application support",
    summary: "Documents, forms and deadlines, kept in one place.",
    example: "A checklist for each application you decide to make.",
    highlights: ["Document checklist per programme", "Reminders before each deadline"],
  },
  {
    id: "m5",
    title: "Switching or upskilling",
    summary: "For working professionals who want to study without stopping work.",
    example: "Five years in operations, aiming for management.",
    highlights: ["Online, weekend and evening formats", "Compared against your work hours"],
  },
  {
    id: "m6",
    title: "Straight answers",
    summary: "If a programme is not a good fit, we tell you.",
    example: "No promised outcomes, only what we can stand behind.",
    highlights: ["We explain the trade-offs of each option", "The decision stays with you"],
  },
];

export const COMMITMENTS: readonly CommitmentItem[] = [
  {
    title: "Promise admission, a job or a salary.",
    description: "We can guide and explain. Outcomes depend on you and on the institution, so we do not guarantee them.",
  },
  {
    title: "Call an institution a partner when it is not.",
    description: "The Official Partner label is used only where a partnership is confirmed. Every other listing says it is for information.",
  },
  {
    title: "Show a fee, ranking or placement figure we have not verified.",
    description: "If we cannot confirm a number, we leave it out rather than fill the space.",
  },
];

export const PARTNER_LISTING_SAMPLES: readonly PartnerListingSample[] = [
  {
    badge: "Official Partner",
    isPartner: true,
    level: "Postgraduate",
    title: "MBA (Online)",
    institution: "Summit Open University (demo)",
  },
  {
    badge: "Information listing",
    isPartner: false,
    level: "Undergraduate",
    title: "B.Com (Finance)",
    institution: "Riverside University (demo)",
  },
];

export const LANDING_FAQS: readonly LandingFaqItem[] = [
  {
    question: "Will you guarantee me admission?",
    answer: "No. We help you choose and apply well, but admission is decided by the institution. Be careful of anyone who promises it.",
    defaultOpen: true,
  },
  {
    question: "Which programmes can I compare?",
    answer: "Undergraduate, postgraduate, diploma and certificate programmes, in full-time, online, weekend and evening formats.",
  },
  {
    question: "I work full time. Can I still study?",
    answer: "Often yes. Many programmes run online or on weekends. We compare formats against your working hours before suggesting any.",
  },
  {
    question: "How does the callback work?",
    answer: "Leave your name and mobile number and choose a time. A counsellor calls you then. We only call after you have agreed to be contacted.",
  },
  {
    question: "What happens to my details?",
    answer: "They are used to contact you about counselling. The privacy policy explains how they are handled and how to ask us to remove them.",
  },
];

export const EXPLORE_LINKS: readonly ExploreLinkItem[] = [
  { href: "/courses", label: "Courses", description: "Search and filter programmes" },
  { href: "/universities", label: "Universities", description: "Institution directory" },
  { href: "/compare", label: "Compare", description: "Side-by-side courses & colleges" },
  { href: "/students", label: "For students", description: "Class 10, Class 12, UG and PG" },
  { href: "/working-professionals", label: "For working professionals", description: "Grow, switch or upskill" },
  { href: "/career-guidance", label: "Career guidance", description: "How a counsellor helps" },
  { href: "/resources", label: "Resources", description: "Checklists & guides" },
];
