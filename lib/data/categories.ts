export const disciplines = [
  { slug: "management", name: "Management", blurb: "MBA, BBA, executive programmes" },
  { slug: "engineering-technology", name: "Engineering & Technology", blurb: "B.Tech, M.Tech, diplomas" },
  { slug: "medical-allied-health", name: "Medical & Allied Health", blurb: "Nursing, pharmacy, paramedical" },
  { slug: "law", name: "Law", blurb: "LLB, BA LLB, LLM" },
  { slug: "commerce-finance", name: "Commerce & Finance", blurb: "B.Com, M.Com, accounting" },
  { slug: "arts-humanities", name: "Arts & Humanities", blurb: "BA, MA, social sciences" },
  { slug: "science", name: "Science", blurb: "B.Sc, M.Sc, research tracks" },
  { slug: "it-computer-applications", name: "IT & Computer Applications", blurb: "BCA, MCA, data and cloud" },
  { slug: "design-creative-arts", name: "Design & Creative Arts", blurb: "Design, media, animation" },
  { slug: "online-distance", name: "Online / Distance Learning", blurb: "Flexible degrees and diplomas" },
  { slug: "professional-programmes", name: "Professional Programmes", blurb: "Certifications and short courses" },
] as const;

export type DisciplineSlug = (typeof disciplines)[number]["slug"];

export const levels = ["Certificate", "Diploma", "Undergraduate", "Postgraduate", "Executive programme", "Doctoral", "Professional"] as const;
export type Level = (typeof levels)[number];

export const courseCategories = [
  "Engineering",
  "Management",
  "Computer Applications",
  "Science",
  "Commerce",
  "Arts and Humanities",
  "Law",
  "Medical and Healthcare",
  "Pharmacy",
  "Education",
  "Design",
  "Agriculture",
  "Diploma and Vocational",
  "Other Professional Programmes",
] as const;

export const modes = ["On-campus", "Online", "Distance", "Hybrid"] as const;
export type Mode = (typeof modes)[number];

export const durationBuckets = [
  { id: "lt1", label: "Under 1 year", test: (m: number) => m < 12 },
  { id: "1-2", label: "1 to 2 years", test: (m: number) => m >= 12 && m <= 24 },
  { id: "3", label: "3 years", test: (m: number) => m === 36 },
  { id: "4+", label: "4 years or more", test: (m: number) => m >= 48 },
] as const;

export const formatDuration = (months: number) => {
  if (months < 12) return `${months} months`;
  const y = months / 12;
  return Number.isInteger(y) ? `${y} ${y === 1 ? "year" : "years"}` : `${months} months`;
};
