// Real verified informational listings (demo: false) carry official domains and verified
// facts from official university sites. Legacy development placeholders (demo: true)
// remain clearly labelled and are never represented as verified partners or live data.

export type InstitutionType =
  | "Central university"
  | "Deemed university"
  | "Private university"
  | "State university"
  | "Private institute"
  | "Autonomous college"
  | "Open / distance university"
  | "Online university"
  | "International university";

export type StudyCountry = "India" | "United Kingdom" | "Canada" | "Australia" | "Germany";

export type AccreditationRecord = {
  body: string;
  status: string;
  verifiedOn: string;
};

export type UniversityFaq = {
  q: string;
  a: string;
};

export type University = {
  slug: string;
  name: string;
  city: string;
  state: string;
  country: StudyCountry;
  type: InstitutionType;
  partner: boolean; // true only with a confirmed, active written partnership
  overview: string;
  modes: ("On-campus" | "Online" | "Distance" | "Hybrid")[];
  applicationNote: string;
  logoUrl?: string; // populated ONLY with verified institution logo assets
  tuitionSummary?: string; // populated ONLY once verified & date-stamped
  verifiedOn?: string; // date a fact set was verified
  accreditations?: AccreditationRecord[]; // populated ONLY once verified; never invented
  websiteUrl?: string; // populated ONLY with verified official institution domain
  admissionsUrl?: string; // official university admission / study portal URL
  establishedYear?: number; // populated ONLY once verified
  faqs?: UniversityFaq[];
  demo: boolean;
};

export const universities: University[] = [
  {
    slug: "university-of-delhi",
    name: "University of Delhi",
    city: "New Delhi",
    state: "Delhi",
    country: "India",
    type: "Central university",
    partner: false,
    overview:
      "A major public central university in New Delhi offering undergraduate, postgraduate and distance education programmes across humanities, sciences, commerce, management and law.",
    modes: ["On-campus", "Distance"],
    applicationNote:
      "Undergraduate and postgraduate admissions primarily follow official CUET (UG/PG) and University of Delhi portal notifications.",
    websiteUrl: "https://www.du.ac.in",
    establishedYear: 1922,
    verifiedOn: "2026-12-22",
    faqs: [
      {
        q: "Does University of Delhi have an official partnership with Yuktaro?",
        a: "No. This is an informational public university profile based on verified public facts. Check du.ac.in directly for official notices.",
      },
      {
        q: "Where do I confirm current tuition and admission dates for Delhi University?",
        a: "Exact fees vary by college and programme and should be confirmed directly on www.du.ac.in during the admission cycle.",
      },
    ],
    demo: false,
  },
  {
    slug: "ignou",
    name: "Indira Gandhi National Open University (IGNOU)",
    city: "New Delhi",
    state: "Delhi",
    country: "India",
    type: "Open / distance university",
    partner: false,
    overview:
      "India's national central open university delivering distance and online degrees, diplomas and certificates through regional study centres and digital platforms.",
    modes: ["Distance", "Online"],
    applicationNote:
      "Applications open across January and July admission cycles via IGNOU's official admission portal.",
    websiteUrl: "https://www.ignou.ac.in",
    establishedYear: 1985,
    verifiedOn: "2026-12-22",
    faqs: [
      {
        q: "Who is IGNOU suitable for?",
        a: "Learners seeking flexible open, distance or online programmes including working professionals and students unable to attend daily campus classes.",
      },
    ],
    demo: false,
  },
  {
    slug: "manipal-academy-of-higher-education",
    name: "Manipal Academy of Higher Education (MAHE)",
    city: "Manipal",
    state: "Karnataka",
    country: "India",
    type: "Deemed university",
    partner: false,
    overview:
      "A multi-disciplinary deemed university originating in 1953 (deemed university status in 1993), spanning health sciences, engineering, management, design and online degrees.",
    modes: ["On-campus", "Online"],
    applicationNote:
      "Programmes accept online applications via MAHE's official admissions portal with entrance tests or merit shortlisting depending on degree level.",
    websiteUrl: "https://www.manipal.edu",
    admissionsUrl: "https://admissions.manipal.edu",
    establishedYear: 1953,
    verifiedOn: "2026-12-22",
    demo: false,
  },
  {
    slug: "amity-university-online",
    name: "Amity University Online",
    city: "Noida",
    state: "Uttar Pradesh",
    country: "India",
    type: "Online university",
    partner: false,
    overview:
      "Online education arm offering UGC-entitled undergraduate, postgraduate and professional degree programmes built around recorded content, live faculty sessions and remote exams.",
    modes: ["Online"],
    applicationNote:
      "Direct online application with academic marksheets and identity verification through the official portal.",
    websiteUrl: "https://amityonline.com",
    verifiedOn: "2026-12-22",
    accreditations: [
      {
        body: "UGC-DEB Entitlement",
        status: "UGC-entitled online degree programmes (confirm current academic session intake on official portal)",
        verifiedOn: "2026-12-22",
      },
    ],
    demo: false,
  },
  {
    slug: "university-of-manchester",
    name: "The University of Manchester",
    city: "Manchester",
    state: "United Kingdom",
    country: "United Kingdom",
    type: "International university",
    partner: false,
    overview:
      "A research university in the United Kingdom tracing its origins to 1824 (merged in its current royal charter form in 2004), offering undergraduate, Master's and online study options.",
    modes: ["On-campus", "Online"],
    applicationNote:
      "Undergraduate applications run through UCAS; postgraduate taught and research applications submit via the university's official admissions portal.",
    websiteUrl: "https://www.manchester.ac.uk",
    establishedYear: 1824,
    verifiedOn: "2026-12-22",
    demo: false,
  },
  {
    slug: "university-of-toronto",
    name: "University of Toronto",
    city: "Toronto",
    state: "Ontario",
    country: "Canada",
    type: "International university",
    partner: false,
    overview:
      "A major Canadian public research university founded in 1827 across three campuses in the Greater Toronto Area, covering engineering, computing, management, arts and sciences.",
    modes: ["On-campus"],
    applicationNote:
      "International undergraduate and graduate applications follow faculty-specific portal deadlines, official transcripts and English proficiency requirements.",
    websiteUrl: "https://www.utoronto.ca",
    establishedYear: 1827,
    verifiedOn: "2026-12-22",
    demo: false,
  },
  {
    slug: "university-of-melbourne",
    name: "The University of Melbourne",
    city: "Melbourne",
    state: "Victoria",
    country: "Australia",
    type: "International university",
    partner: false,
    overview:
      "An Australian public research university founded in 1853, known for breadth-based undergraduate degrees and graduate programmes across engineering, computing, business and sciences.",
    modes: ["On-campus"],
    applicationNote:
      "International students apply online with verified transcripts and English scores ahead of February and July intakes.",
    websiteUrl: "https://www.unimelb.edu.au",
    admissionsUrl: "https://study.unimelb.edu.au",
    establishedYear: 1853,
    verifiedOn: "2026-12-22",
    demo: false,
  },
  {
    slug: "technical-university-of-munich",
    name: "Technical University of Munich (TUM)",
    city: "Munich",
    state: "Bavaria",
    country: "Germany",
    type: "International university",
    partner: false,
    overview:
      "A public technical university in Germany founded in 1868 specialising in engineering, computer science, natural sciences and technology management, including English-taught Master's degrees.",
    modes: ["On-campus"],
    applicationNote:
      "International applicants apply through TUMonline (and uni-assist VPD / APS India verification where applicable).",
    websiteUrl: "https://www.tum.de",
    establishedYear: 1868,
    verifiedOn: "2026-12-22",
    demo: false,
  },
  {
    slug: "aravali-institute-of-management",
    name: "Aravali Institute of Management",
    city: "Gurugram",
    state: "Haryana",
    country: "India",
    type: "Private institute",
    partner: false,
    overview:
      "A sample management school profile illustrating full-time and executive programmes for graduates and early-career professionals.",
    modes: ["On-campus", "Hybrid"],
    applicationNote: "Applications open through the institute's online portal. Entrance score or interview may apply.",
    demo: true,
  },
  {
    slug: "sahyadri-university-of-technology",
    name: "Sahyadri University of Technology",
    city: "Pune",
    state: "Maharashtra",
    country: "India",
    type: "Private university",
    partner: false,
    overview: "A sample technology-focused university profile with undergraduate and postgraduate engineering and computing programmes.",
    modes: ["On-campus"],
    applicationNote: "Admission usually considers entrance exam scores. Check the current cycle on the official site.",
    demo: true,
  },
  {
    slug: "kaveri-state-university",
    name: "Kaveri State University",
    city: "Bengaluru",
    state: "Karnataka",
    country: "India",
    type: "State university",
    partner: false,
    overview: "A sample multi-disciplinary state university profile covering science, arts and commerce departments.",
    modes: ["On-campus"],
    applicationNote: "State-level admission rules and reservation policies apply. Confirm domicile requirements.",
    demo: true,
  },
  {
    slug: "gomti-institute-of-health-sciences",
    name: "Gomti Institute of Health Sciences",
    city: "Lucknow",
    state: "Uttar Pradesh",
    country: "India",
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
    country: "India",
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
    country: "India",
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
    country: "India",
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
    country: "India",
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
    country: "India",
    type: "Online university",
    partner: false,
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
    country: "India",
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
    country: "India",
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
    country: "India",
    type: "Private institute",
    partner: false,
    overview: "An executive education school for managers, with weekend and blended programmes.",
    modes: ["Hybrid", "Online"],
    applicationNote: "Typically needs a minimum work-experience threshold. A short interview may be part of the process.",
    demo: true,
  },
  {
    slug: "uk-partner-placeholder",
    name: "UK University Listing (Placeholder)",
    city: "London",
    state: "United Kingdom",
    country: "United Kingdom",
    type: "International university",
    partner: false,
    overview: "Development placeholder profile for a UK higher education partner offering one-year Master's and undergraduate degrees.",
    modes: ["On-campus"],
    applicationNote: "Verified partner institutions will display CAS, English proficiency and intake timelines once onboarded.",
    demo: true,
  },
  {
    slug: "canada-partner-placeholder",
    name: "Canadian University Listing (Placeholder)",
    city: "Toronto",
    state: "Ontario",
    country: "Canada",
    type: "International university",
    partner: false,
    overview: "Development placeholder profile for a Canadian university or public college supporting UG, PG and co-op pathways.",
    modes: ["On-campus"],
    applicationNote: "Verified partner profiles will publish official intake dates, tuition schedules and study permit checklists.",
    demo: true,
  },
  {
    slug: "australia-partner-placeholder",
    name: "Australian University Listing (Placeholder)",
    city: "Melbourne",
    state: "Victoria",
    country: "Australia",
    type: "International university",
    partner: false,
    overview: "Development placeholder profile for an Australian institution offering MS, MBA and undergraduate programmes.",
    modes: ["On-campus"],
    applicationNote: "Verified partner profiles will display CoE steps, English requirements and official fee schedules.",
    demo: true,
  },
  {
    slug: "germany-partner-placeholder",
    name: "German University Listing (Placeholder)",
    city: "Munich",
    state: "Bavaria",
    country: "Germany",
    type: "International university",
    partner: false,
    overview: "Development placeholder profile for a German technical or applied sciences university offering English-taught Master's tracks.",
    modes: ["On-campus"],
    applicationNote: "Verified profiles will include APS verification guidance, language thresholds and semester schedules.",
    demo: true,
  },
];

export const getUniversity = (slug: string) => universities.find((u) => u.slug === slug);
export const institutionTypes = Array.from(new Set(universities.map((u) => u.type)));
export const states = Array.from(new Set(universities.map((u) => u.state))).sort();
export const countries: StudyCountry[] = ["India", "United Kingdom", "Canada", "Australia", "Germany"];
