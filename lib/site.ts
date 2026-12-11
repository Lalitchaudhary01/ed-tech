// Single source of truth for brand and contact details.
// Every value marked PLACEHOLDER must be replaced before launch.

export const site = {
  name: "Disha", // PLACEHOLDER working name; brief says brand name is "to be finalised"
  descriptor: "Career & Education Advisory",
  tagline: "Your Career. Your Growth. Our Guidance.",
  description:
    "From choosing your first degree to achieving your next career milestone, we help you explore the right courses, institutions and opportunities.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.example.com",
  phone: "+91 00000 00000", // PLACEHOLDER
  phoneHref: "+910000000000", // PLACEHOLDER
  whatsapp: "910000000000", // PLACEHOLDER (country code + number, digits only)
  email: "hello@example.com", // PLACEHOLDER
  address: "Office address to be added", // PLACEHOLDER
  hours: "Mon to Sat, 10:00 am to 7:00 pm IST", // PLACEHOLDER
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
  ],
};
