// Single source of truth for brand and contact details.
// Every value marked PLACEHOLDER must be replaced before launch.

const rawSiteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "").trim().replace(/\/$/, "");

export const site = {
  name: "Yuktaro",
  descriptor: "Find Your Path. Choose Your Future.",
  tagline: "Find Your Path. Choose Your Future.",
  description:
    "A trusted education platform helping students and professionals discover courses, compare universities and make informed admission decisions in India and abroad.",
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

I would like to explore education opportunities and receive personalised admission guidance.

Please contact me.

Thank you.`;

export function buildUniversityWhatsAppMessage({
  universityName,
  country,
  courseName = "Open / Guidance needed",
}: {
  universityName: string;
  country: string;
  courseName?: string;
}) {
  return `Hello Yuktaro Team,

I am interested in admission guidance.

University: ${universityName}
Country: ${country}
Preferred Course: ${courseName}

Please share the admission process, eligibility and fee details.

Thank you.`;
}

export function buildCourseWhatsAppMessage({
  courseName,
  country = "India / Open",
  studyMode = "Flexible",
}: {
  courseName: string;
  country?: string;
  studyMode?: string;
}) {
  return `Hello Yuktaro Team,

I am interested in the following programme:

Course: ${courseName}
Preferred Destination: ${country}
Study Mode: ${studyMode}

Please help me with suitable university options and admission guidance.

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
    { label: "Explore courses", href: "/courses", note: "Search and filter programmes" },
    { label: "Explore universities", href: "/universities", note: "Institution directory" },
    { label: "Compare options", href: "/compare", note: "Side-by-side courses & universities" },
    { label: "Resources & guides", href: "/resources", note: "Checklists and decision guides" },
  ],
};
