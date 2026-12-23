// Single source of truth for brand and contact details.
// Every value marked PLACEHOLDER must be replaced before launch.

const rawSiteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "").trim().replace(/\/$/, "");

export const site = {
  name: "Yuktaro",
  descriptor: "Find Your Path. Choose Your Future.",
  tagline: "Find Your Path. Choose Your Future.",
  description:
    "Explore Indian universities, colleges and courses, compare institutions side by side and receive honest personalised admission guidance.",
  url: rawSiteUrl || "https://www.yuktaro.in",
  isSiteUrlConfigured: true,
  phone: "+91 95482 29115",
  phoneHref: "+919548229115",
  whatsapp: "919548229115",
  email: "sumitupadhyay@yuktaro.in",
  address: "Office address to be published once confirmed",
  hours: "Mon to Sat, 10:00 am to 7:00 pm IST",
  hasPlaceholderContact: false,
  // Add verified profile URLs here; the footer renders only profiles that exist.
  social: [] as { label: string; href: string }[],
};

export const GENERAL_WHATSAPP_MESSAGE = `Hello Yuktaro Team,

I would like to explore university, college and course options in India and receive personalised admission guidance.

Please contact me.

Thank you.`;

export function buildUniversityWhatsAppMessage({
  universityName,
  country = "India",
  state,
  courseName = "Open / Guidance needed",
}: {
  universityName: string;
  country?: string;
  state?: string;
  courseName?: string;
}) {
  const locationLine = state ? `${state}, ${country}` : country;
  return `Hello Yuktaro Team,

I am interested in admission guidance.

Institution: ${universityName}
Location: ${locationLine}
Preferred Course: ${courseName}

Please share the admission process, eligibility and verified fee details.

Thank you.`;
}

export function buildCourseWhatsAppMessage({
  courseName,
  country = "India",
  studyMode = "Flexible",
}: {
  courseName: string;
  country?: string;
  studyMode?: string;
}) {
  return `Hello Yuktaro Team,

I am interested in the following programme in ${country}:

Course: ${courseName}
Study Mode: ${studyMode}

Please help me with suitable Indian universities, colleges and admission guidance.

Thank you.`;
}

export const whatsappLink = (text = GENERAL_WHATSAPP_MESSAGE) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const nav = {
  students: [
    { label: "Student guidance", href: "/students", note: "Class 10, Class 12, UG and PG" },
    { label: "Courses for students", href: "/courses?level=Undergraduate", note: "Browse undergraduate options" },
    { label: "Admission support", href: "/students#admission", note: "Forms, documents, follow-up" },
  ],
  professionals: [
    { label: "Professional guidance", href: "/working-professionals", note: "Growth, switch or upskill" },
    { label: "MBA and Executive MBA", href: "/courses?q=MBA", note: "Management programmes" },
    { label: "Online degrees", href: "/courses?mode=Online", note: "Study around work" },
  ],
  explore: [
    { label: "Explore universities", href: "/universities", note: "Indian university directory" },
    { label: "Explore colleges", href: "/colleges", note: "Indian college directory" },
    { label: "Explore courses", href: "/courses", note: "Search and filter programmes" },
    { label: "Compare options", href: "/compare", note: "Side-by-side courses & universities" },
    { label: "Resources & guides", href: "/resources", note: "Checklists and Indian admission guides" },
  ],
};
