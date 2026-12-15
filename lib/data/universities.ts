// DEMO DATA. These institutions are illustrative, not real listings.
// Replace with verified records. Never add rankings, accreditation, placement
// or recognition claims unless they are verified and maintained.

export type InstitutionType =
  | "Private university"
  | "State university"
  | "Private institute"
  | "Autonomous college"
  | "Open / distance university"
  | "Online university";

export type AccreditationRecord = {
  body: string;
  status: string;
  verifiedOn: string;
};

export type University = {
  slug: string;
  name: string;
  city: string;
  state: string;
  type: InstitutionType;
  partner: boolean; // true only with a confirmed, active written partnership
  overview: string;
  modes: ("On-campus" | "Online" | "Distance" | "Hybrid")[];
  applicationNote: string;
  verifiedOn?: string; // date a fee or fact set was last verified
  accreditations?: AccreditationRecord[]; // populated ONLY once verified; never invented
  websiteUrl?: string; // populated ONLY with verified official institution domain
  establishedYear?: number; // populated ONLY once verified
  demo: true;
};

export const universities: University[] = [
  {
    slug: "aravali-institute-of-management",
    name: "Aravali Institute of Management",
    city: "Gurugram",
    state: "Haryana",
    type: "Private institute",
    partner: true,
    overview:
      "A management school offering full-time and executive programmes for graduates and early-career professionals.",
    modes: ["On-campus", "Hybrid"],
    applicationNote: "Applications open through the institute's online portal. Entrance score or interview may apply.",
    demo: true,
  },
  {
    slug: "sahyadri-university-of-technology",
    name: "Sahyadri University of Technology",
    city: "Pune",
    state: "Maharashtra",
    type: "Private university",
    partner: false,
    overview: "A technology-focused university with undergraduate and postgraduate engineering and computing programmes.",
    modes: ["On-campus"],
    applicationNote: "Admission usually considers entrance exam scores. Check the current cycle on the official site.",
    demo: true,
  },
  {
    slug: "kaveri-state-university",
    name: "Kaveri State University",
    city: "Bengaluru",
    state: "Karnataka",
    type: "State university",
    partner: false,
    overview: "A multi-disciplinary state university with science, arts and commerce departments and affiliated colleges.",
    modes: ["On-campus"],
    applicationNote: "State-level admission rules and reservation policies apply. Confirm domicile requirements.",
    demo: true,
  },
  {
    slug: "gomti-institute-of-health-sciences",
    name: "Gomti Institute of Health Sciences",
    city: "Lucknow",
    state: "Uttar Pradesh",
    type: "Private institute",
    partner: false,
    overview: "A health sciences institute with nursing, pharmacy and allied health programmes.",
    modes: ["On-campus"],
    applicationNote: "Programmes may need regulator-approved entry requirements. Verify before applying.",
    demo: true,
  },
  {
    slug: "narmada-school-of-law",
    name: "Narmada School of Law",
    city: "Bhopal",
    state: "Madhya Pradesh",
    type: "Private institute",
    partner: false,
    overview: "A law school offering integrated and postgraduate law programmes.",
    modes: ["On-campus"],
    applicationNote: "Many law programmes rely on a national or state law entrance test. Check the current notification.",
    demo: true,
  },
  {
    slug: "brahmaputra-open-university",
    name: "Brahmaputra Open University",
    city: "Guwahati",
    state: "Assam",
    type: "Open / distance university",
    partner: false,
    overview: "An open university delivering degrees and diplomas through distance learning with regional study centres.",
    modes: ["Distance", "Online"],
    applicationNote: "Rolling admissions through study centres or online. Keep identity and marksheet scans ready.",
    demo: true,
  },
  {
    slug: "chambal-university-of-commerce",
    name: "Chambal University of Commerce",
    city: "Jaipur",
    state: "Rajasthan",
    type: "Private university",
    partner: false,
    overview: "A commerce and finance university with undergraduate, postgraduate and professional-pathway programmes.",
    modes: ["On-campus", "Hybrid"],
    applicationNote: "Merit-based admission on qualifying exam marks, with a counselling round.",
    demo: true,
  },
  {
    slug: "hooghly-design-academy",
    name: "Hooghly Design Academy",
    city: "Kolkata",
    state: "West Bengal",
    type: "Private institute",
    partner: false,
    overview: "A design school covering communication, product and media design with studio-based learning.",
    modes: ["On-campus"],
    applicationNote: "A portfolio or aptitude test is commonly part of admission.",
    demo: true,
  },
  {
    slug: "deccan-online-university",
    name: "Deccan Online University",
    city: "Hyderabad",
    state: "Telangana",
    type: "Online university",
    partner: true,
    overview: "An online university built for working adults, with weekend live sessions and recorded content.",
    modes: ["Online"],
    applicationNote: "Fully online application and document upload. Check that the degree is recognised for your purpose.",
    demo: true,
  },
  {
    slug: "yamuna-institute-of-computing",
    name: "Yamuna Institute of Computing",
    city: "Noida",
    state: "Uttar Pradesh",
    type: "Private institute",
    partner: false,
    overview: "A computing institute with BCA, MCA and short-term technology programmes.",
    modes: ["On-campus", "Hybrid", "Online"],
    applicationNote: "Merit-based admission. Some programmes offer a weekend format.",
    demo: true,
  },
  {
    slug: "periyar-arts-and-science-college",
    name: "Periyar Arts and Science College",
    city: "Chennai",
    state: "Tamil Nadu",
    type: "Autonomous college",
    partner: false,
    overview: "An autonomous college offering arts, science and commerce degrees at undergraduate and postgraduate level.",
    modes: ["On-campus"],
    applicationNote: "Applications are generally accepted after Class 12 results. Seat matrix varies each year.",
    demo: true,
  },
  {
    slug: "sabarmati-executive-school",
    name: "Sabarmati Executive School",
    city: "Ahmedabad",
    state: "Gujarat",
    type: "Private institute",
    partner: false,
    overview: "An executive education school for managers, with weekend and blended programmes.",
    modes: ["Hybrid", "Online"],
    applicationNote: "Typically needs a minimum work-experience threshold. A short interview may be part of the process.",
    demo: true,
  },
];

export const getUniversity = (slug: string) => universities.find((u) => u.slug === slug);
export const institutionTypes = Array.from(new Set(universities.map((u) => u.type)));
export const states = Array.from(new Set(universities.map((u) => u.state))).sort();
