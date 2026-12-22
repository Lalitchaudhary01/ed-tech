// Single source of truth for brand and contact details.
// Every value marked PLACEHOLDER must be replaced before launch.

const rawSiteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "").trim().replace(/\/$/, "");

export const site = {
  name: "Yuktaro",
  descriptor: "Career & Education Advisory",
  tagline: "Your Career. Your Growth. Our Guidance.",
  description:
    "From choosing your first degree to achieving your next career milestone, we help you explore the right courses, institutions and opportunities.",
  url: rawSiteUrl || "https://yuktaro.in",
  isSiteUrlConfigured: true,
  phone: "+91 95482 29115",
  phoneHref: "+919548229115",
  whatsapp: "919548229115",
  email: "sumitupadhyay@yuktaro.in",
  address: "Office address to be added", // Optional physical office address
  hours: "Mon to Sat, 10:00 am to 7:00 pm IST",
  hasPlaceholderContact: false,
  // Add real profile URLs here; the footer renders only the ones that are set.
  social: [] as { label: string; href: string }[],
};

export const whatsappLink = (text = "Hi, I would like career guidance.") =>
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
