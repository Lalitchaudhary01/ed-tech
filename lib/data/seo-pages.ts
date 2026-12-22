import type { Faq } from "./content";

export type SeoPageKey =
  | "universities-in-india"
  | "private-universities-in-india"
  | "government-universities-in-india"
  | "online-universities-in-india"
  | "online-mba"
  | "online-mca"
  | "mba-admission"
  | "bba-admission"
  | "study-in-uk"
  | "study-in-canada"
  | "study-in-australia"
  | "study-in-germany";

export interface SeoLandingConfig {
  slug: SeoPageKey;
  breadcrumbParent: { name: string; path: string };
  breadcrumbLabel: string;
  seoTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  intro: string;
  tone: "mist" | "navy";
  image: { src: string; alt: string };
  overviewHeading: string;
  overviewParagraphs: string[];
  keyHighlights: Array<{ title: string; body: string }>;
  admissionHeading: string;
  admissionPoints: string[];
  eligibilityNote: string;
  officialLinks?: Array<{ label: string; url: string }>;
  universitySlugs: string[];
  universitySectionTitle: string;
  courseSlugs: string[];
  courseSectionTitle: string;
  whatsappConfig: {
    kind: "course" | "general";
    courseName?: string;
    country: string;
    studyMode?: string;
    ctaLabel: string;
  };
  faqs: Faq[];
  relatedLinks: Array<{ label: string; href: string; description: string }>;
}

export const seoPages: Record<SeoPageKey, SeoLandingConfig> = {
  "universities-in-india": {
    slug: "universities-in-india",
    breadcrumbParent: { name: "Study in India", path: "/study-in-india" },
    breadcrumbLabel: "Universities in India",
    seoTitle: "Universities in India — Central, State, Deemed & Online Directory",
    metaDescription:
      "Compare central, state, deemed, private and online universities in India by degree level, study mode, eligibility and official admission portals.",
    eyebrow: "India Higher Education",
    h1: "Compare Universities in India by Type, Mode & Eligibility",
    intro:
      "Evaluate central, deemed, open and online universities across India with transparent official websites, entrance pathways and honest admission support.",
    tone: "mist",
    image: { src: "/images/study-india.jpg", alt: "Indian university campus library with students collaborating" },
    overviewHeading: "How Indian university categories differ",
    overviewParagraphs: [
      "Indian higher education encompasses Central Universities, State Universities, Deemed-to-be Universities, Private Universities and National Open Universities. Each category follows different admission examinations, tuition policies and campus structures.",
      "Yuktaro publishes official university domains and verified public profiles alongside transparent partnership disclosures so families can verify details before applying.",
    ],
    keyHighlights: [
      { title: "Central & State Universities", body: "Follow public regulatory mandates, CUET/national test routes and subsidised tuition schedules." },
      { title: "Deemed & Private Universities", body: "Conduct multi-round merit or university-level tests with flexible specialisations." },
      { title: "Open & Online Universities", body: "Serve remote and working learners via UGC-DEB entitled online or distance delivery." },
    ],
    admissionHeading: "Core checks before applying to any Indian university",
    admissionPoints: [
      "Confirm UGC / statutory recognition (and AICTE/regulatory approval for technical, nursing or law degrees).",
      "Match CUET, JEE Main, CAT, CLAT or university entrance dates with your academic calendar.",
      "Review full multi-year tuition, exam and hostel/living expenses before paying registration fees.",
    ],
    eligibilityNote:
      "Undergraduate admission requires Class 12 completion from a recognised board; postgraduate admission requires a recognised bachelor's degree with stream-specific prerequisites.",
    universitySlugs: ["university-of-delhi", "manipal-academy-of-higher-education", "ignou", "amity-university-online"],
    universitySectionTitle: "Verified public universities in India",
    courseSlugs: ["mba-general-management", "bba", "btech-computer-science"],
    courseSectionTitle: "Popular programmes in India",
    whatsappConfig: {
      kind: "course",
      courseName: "UG / PG Admission in India",
      country: "India",
      studyMode: "On-campus / Online",
      ctaLabel: "Ask an Advisor on WhatsApp",
    },
    faqs: [
      { topic: "Universities in India", q: "Which entrance exams apply across universities in India?", a: "Central universities typically rely on CUET (UG/PG), engineering programmes consider JEE Main or institute tests, and MBA tracks use CAT, XAT, CMAT or university interviews." },
      { topic: "Universities in India", q: "How does Yuktaro verify university data?", a: "We cross-check official institution portals and publish established dates, websites and regulatory notes only when directly verified." },
    ],
    relatedLinks: [
      { label: "Government Universities in India", href: "/government-universities-in-india", description: "Central, state and national open university routes." },
      { label: "Private Universities in India", href: "/private-universities-in-india", description: "Deemed and private university admission paths." },
      { label: "Online Universities in India", href: "/online-universities-in-india", description: "UGC-DEB entitled online & flexible degrees." },
    ],
  },

  "private-universities-in-india": {
    slug: "private-universities-in-india",
    breadcrumbParent: { name: "Study in India", path: "/study-in-india" },
    breadcrumbLabel: "Private Universities",
    seoTitle: "Private & Deemed Universities in India — Admission & Comparison Guide",
    metaDescription:
      "Understand private and deemed universities in India: admission routes, intake flexibility, accreditation checks and transparent fee comparisons.",
    eyebrow: "Private & Deemed Institutions",
    h1: "Private and Deemed Universities in India",
    intro:
      "Compare autonomous private and deemed-to-be universities offering rolling admissions, specialised tracks and flexible online degrees.",
    tone: "mist",
    image: { src: "/images/hero-campus.jpg", alt: "Modern Indian university campus architecture and student walkway" },
    overviewHeading: "Evaluating private and deemed universities objectively",
    overviewParagraphs: [
      "Private and deemed universities established under State Acts or UGC Section 3 frequently run multiple admission rounds each year, accept both national exams and institutional tests, and offer emerging interdisciplinary electives.",
      "Because tuition varies significantly across institutions, compare total programme fees, refund policies and statutory approvals before submitting deposits.",
    ],
    keyHighlights: [
      { title: "Multi-Round Intakes", body: "Often run spring/autumn or rolling admission windows alongside national exam scores." },
      { title: "Industry-Oriented Electives", body: "Broad coverage across Management, Computer Applications, Engineering, Design and Allied Health." },
      { title: "Fee & Scholarship Clarity", body: "Verify scholarship continuation criteria (CGPA/attendance rules) directly in official prospectuses." },
    ],
    admissionHeading: "Verification steps for private university applicants",
    admissionPoints: [
      "Confirm the university appears on official UGC recognised lists (and UGC-DEB for online formats).",
      "Check whether admission is merit-based, institutional test-based or via JEE/CAT/CLAT scores.",
      "Request complete semester-wise fee schedules including registration, exam and hostel charges.",
    ],
    eligibilityNote:
      "Minimum percentage cutoffs and accepted entrance exams are set by each institution and published per intake.",
    universitySlugs: ["manipal-academy-of-higher-education", "amity-university-online"],
    universitySectionTitle: "Sample verified deemed & online profiles",
    courseSlugs: ["bba", "btech-computer-science", "online-mba"],
    courseSectionTitle: "Common programmes at private & deemed institutions",
    whatsappConfig: {
      kind: "course",
      courseName: "Private / Deemed University Shortlisting",
      country: "India",
      studyMode: "On-campus / Online",
      ctaLabel: "Shortlist on WhatsApp",
    },
    faqs: [
      { topic: "Private universities", q: "Are degrees from UGC-recognised private universities valid for jobs and PG study?", a: "Yes, provided the university is duly established under State/Central legislation and any regulated professional or online programme holds statutory approval." },
      { topic: "Private universities", q: "Does Yuktaro show unverified private university fees?", a: "No. Tuition is displayed only once verified and date-stamped from official schedules." },
    ],
    relatedLinks: [
      { label: "Government Universities in India", href: "/government-universities-in-india", description: "Compare against central & open universities." },
      { label: "BBA Admission Guide", href: "/bba-admission", description: "Undergraduate business eligibility & routes." },
      { label: "Compare Side by Side", href: "/compare", description: "Evaluate institutions on one screen." },
    ],
  },

  "government-universities-in-india": {
    slug: "government-universities-in-india",
    breadcrumbParent: { name: "Study in India", path: "/study-in-india" },
    breadcrumbLabel: "Government Universities",
    seoTitle: "Government, Central & Open Universities in India",
    metaDescription:
      "Understand central, state and national open universities in India, CUET & national entrance pathways, and transparent application timelines.",
    eyebrow: "Public Universities",
    h1: "Government, Central & National Open Universities in India",
    intro:
      "Navigate India's public university ecosystem across CUET, national open universities and state-level admissions without losing track of official deadlines.",
    tone: "mist",
    image: { src: "/images/study-india.jpg", alt: "Public university reading room and students preparing for admissions" },
    overviewHeading: "How public and central university admissions work",
    overviewParagraphs: [
      "Central and State universities are established by Acts of Parliament or State Legislatures and offer broad academic programmes with regulated fee structures. National open universities such as IGNOU serve millions of distance and online learners nationwide.",
      "Public university timelines rely strictly on national testing agencies (NTA CUET, JEE, GATE) and official counselling portals — always follow official notices directly.",
    ],
    keyHighlights: [
      { title: "CUET & National Testing", body: "CUET (UG & PG) streamlines entry across central and participating public institutions." },
      { title: "Regulated Tuition", body: "Public institutions maintain subsidised semester tuition across arts, commerce, science and law." },
      { title: "Distance & Open Access", body: "Central open universities run biannual January and July cycles for accessible higher study." },
    ],
    admissionHeading: "Checklist for public university applicants",
    admissionPoints: [
      "Track official NTA CUET, JEE Main or GATE registration windows months before board results.",
      "Keep valid category, EWS, income or domicile certificates issued by competent authorities ready.",
      "Complete institutional counselling registration (such as CSAS for DU) separately after exam scores.",
    ],
    eligibilityNote:
      "Eligibility depends on stream-specific domain subjects, cutoff scores and reservation criteria notified officially each year.",
    officialLinks: [
      { label: "University of Delhi Official Portal", url: "https://www.du.ac.in" },
      { label: "IGNOU Official Portal", url: "https://www.ignou.ac.in" },
    ],
    universitySlugs: ["university-of-delhi", "ignou"],
    universitySectionTitle: "Verified central & public university profiles",
    courseSlugs: ["bcom", "ba-distance", "mba-general-management"],
    courseSectionTitle: "Popular programmes at public & open universities",
    whatsappConfig: {
      kind: "course",
      courseName: "Central / Public University Guidance",
      country: "India",
      studyMode: "On-campus / Distance",
      ctaLabel: "Ask Public University Advisor",
    },
    faqs: [
      { topic: "Government universities", q: "Can Yuktaro help with Central University form readiness?", a: "We explain general timelines, CUET/document checklists and help compare backup options. Seat allotment rests strictly with official counselling portals." },
      { topic: "Government universities", q: "Is IGNOU recognised across India?", a: "Yes, IGNOU is a central university established by an Act of Parliament in 1985." },
    ],
    relatedLinks: [
      { label: "Universities in India", href: "/universities-in-india", description: "Compare all Indian institution types." },
      { label: "Online Universities in India", href: "/online-universities-in-india", description: "Explore flexible UGC-DEB options." },
      { label: "Admission Documents Checklist", href: "/resources/documents-for-admission", description: "Prepare marksheets & certificates early." },
    ],
  },

  "online-universities-in-india": {
    slug: "online-universities-in-india",
    breadcrumbParent: { name: "Online Degrees", path: "/online-degrees" },
    breadcrumbLabel: "Online Universities in India",
    seoTitle: "Online & Distance Education Universities in India | UGC-DEB Checks",
    metaDescription:
      "Compare online and distance universities in India across UGC-DEB approvals, exam formats, live vs recorded delivery and verified programmes.",
    eyebrow: "Online & Open Learning",
    h1: "Online and Distance Education Universities in India",
    intro:
      "Evaluate institutions delivering UGC-entitled Online MBA, Online MCA, BBA, BCA and open degrees built for remote learners and working professionals.",
    tone: "navy",
    image: { src: "/images/professionals-study.jpg", alt: "Working learners studying an online university degree" },
    overviewHeading: "Choosing a credible online university in India",
    overviewParagraphs: [
      "Accredited online education removes relocation barriers while maintaining degree equivalence when delivered by an entitled university. However, programme quality varies widely across LMS usability, live faculty access and exam convenience.",
      "Before paying fees, verify the institution's current UGC-DEB entitlement for your specific degree and intake session.",
    ],
    keyHighlights: [
      { title: "UGC-DEB Entitlement Check", body: "Always confirm the exact degree name appears under the institution's approved session list." },
      { title: "Exam Delivery Format", body: "Check whether exams run via AI-proctored home testing or scheduled regional centres." },
      { title: "Full Cost Disclosure", body: "Confirm whether registration, semester exam and degree convocation charges are separate." },
    ],
    admissionHeading: "Steps to enrol in an online university safely",
    admissionPoints: [
      "Check Academic Bank of Credits (ABC ID) and DEB-ID registration requirements on official portals.",
      "Review weekly live-session timing (usually weekends) alongside recorded backup access.",
      "Compare online vs hybrid vs distance formats before confirming payment.",
    ],
    eligibilityNote:
      "Undergraduate online degrees require Class 12 pass; Online MBA/MCA require a recognised bachelor's degree.",
    officialLinks: [
      { label: "Amity University Online", url: "https://amityonline.com" },
      { label: "IGNOU Official Website", url: "https://www.ignou.ac.in" },
    ],
    universitySlugs: ["amity-university-online", "ignou", "manipal-academy-of-higher-education"],
    universitySectionTitle: "Verified online & flexible universities",
    courseSlugs: ["online-mba", "mca", "bca"],
    courseSectionTitle: "Online UG & PG degrees",
    whatsappConfig: {
      kind: "course",
      courseName: "Online / Distance University Guidance",
      country: "India",
      studyMode: "Online / Distance",
      ctaLabel: "Verify Online Options on WhatsApp",
    },
    faqs: [
      { topic: "Online universities", q: "Are online degrees valid for corporate jobs and government exams?", a: "Under UGC regulations, UGC-DEB entitled online and ODL degrees from recognised universities hold academic equivalence to conventional degrees — always confirm employer or exam-board specifics." },
      { topic: "Online universities", q: "What is the difference between Online and Distance (ODL) degrees?", a: "Online programmes deliver interactive LMS lectures, digital assignments and virtual support; Distance programmes rely more on printed/self-learning materials and regional study centres." },
    ],
    relatedLinks: [
      { label: "Online MBA Guide", href: "/online-mba", description: "Compare Online MBA formats and eligibility." },
      { label: "Online MCA Guide", href: "/online-mca", description: "Explore Online MCA syllabus & requirements." },
      { label: "Online MBA vs Regular MBA", href: "/resources/online-mba-vs-regular-mba-which-is-better", description: "Read the complete format comparison." },
    ],
  },

  "online-mba": {
    slug: "online-mba",
    breadcrumbParent: { name: "Online Degrees", path: "/online-degrees" },
    breadcrumbLabel: "Online MBA",
    seoTitle: "Online MBA Admission in India — Eligibility, Format & Comparison",
    metaDescription:
      "Compare two-year Online MBA programmes in India on eligibility, specialisations, weekend live sessions and UGC-DEB verification.",
    eyebrow: "Postgraduate Online Degree",
    h1: "Online MBA Admission & Comparison Guide",
    intro:
      "Earn a two-year postgraduate management degree alongside work. Compare specialisations, weekly study load and verified institutions transparently.",
    tone: "navy",
    image: { src: "/images/professionals-study.jpg", alt: "Working professionals completing an Online MBA programme" },
    overviewHeading: "Who an Online MBA fits best",
    overviewParagraphs: [
      "An Online MBA is structured over 4 semesters (24 months) with weekend live faculty classes, recorded lectures, case assessments and electives such as Finance, Marketing, HR, Operations and Business Analytics.",
      "It suits early- to mid-career professionals who want formal business foundations and a postgraduate credential without quitting current employment.",
    ],
    keyHighlights: [
      { title: "24-Month Structured Format", body: "Designed around 8–12 study hours per week with flexible LMS access." },
      { title: "Diverse Specialisations", body: "Finance, Marketing, HR Management, Operations and IT / Analytics tracks." },
      { title: "No Campus Relocation", body: "Attend live weekend classes and proctored assessments remotely." },
    ],
    admissionHeading: "Online MBA admission checklist",
    admissionPoints: [
      "Recognised bachelor's degree in any discipline (often 50% aggregate or category relaxations; varies by university).",
      "Prepare Class 10, Class 12, graduation marksheets, ABC ID and government photo ID.",
      "Confirm whether a personal interview or entrance waiver applies at your shortlisted university.",
    ],
    eligibilityNote:
      "Exact percentage thresholds and work-experience preferences vary per institution and intake.",
    universitySlugs: ["amity-university-online", "manipal-academy-of-higher-education", "ignou"],
    universitySectionTitle: "Universities listing Online / Distance MBA options",
    courseSlugs: ["online-mba", "executive-mba", "mba-general-management"],
    courseSectionTitle: "Compare management formats",
    whatsappConfig: {
      kind: "course",
      courseName: "Online MBA",
      country: "India",
      studyMode: "Online",
      ctaLabel: "Enquire for Online MBA on WhatsApp",
    },
    faqs: [
      { topic: "Online MBA", q: "Is an entrance exam like CAT mandatory for an Online MBA?", a: "Many UGC-entitled Online MBA programmes admit graduates based on qualifying degree marks rather than CAT scores, though rules differ per university." },
      { topic: "Online MBA", q: "Can fresh graduates also join an Online MBA?", a: "Yes, unless a specific executive cohort requires minimum years of work experience." },
    ],
    relatedLinks: [
      { label: "Best Online MBA Universities Guide", href: "/resources/best-online-mba-universities-india-comparison", description: "Step-by-step comparison framework." },
      { label: "MBA Admission in India", href: "/mba-admission", description: "Compare full-time campus MBA routes." },
      { label: "For Working Professionals", href: "/working-professionals", description: "Explore all executive & career tracks." },
    ],
  },

  "online-mca": {
    slug: "online-mca",
    breadcrumbParent: { name: "Online Degrees", path: "/online-degrees" },
    breadcrumbLabel: "Online MCA",
    seoTitle: "Online MCA Admission in India — Eligibility, Maths Rule & Universities",
    metaDescription:
      "Explore two-year Online MCA degrees for computing graduates and working IT professionals: eligibility, cloud/AI tracks and university comparisons.",
    eyebrow: "Postgraduate Computing Degree",
    h1: "Online MCA Admission & Eligibility in India",
    intro:
      "Compare two-year Online MCA degrees covering full-stack software development, cloud computing, cybersecurity and applied AI while working.",
    tone: "navy",
    image: { src: "/images/professionals-study.jpg", alt: "Software professional studying an Online MCA course" },
    overviewHeading: "What to check before applying for an Online MCA",
    overviewParagraphs: [
      "The Master of Computer Applications (MCA) is a 2-year (24-month) postgraduate computing degree. For working IT and software support professionals, online delivery offers practical labs, weekend mentorship and recognised postgraduate credentials.",
      "Always verify mathematics eligibility and bridge-course rules if your undergraduate degree was non-CS/non-BCA.",
    ],
    keyHighlights: [
      { title: "Technical Specialisations", body: "Full-Stack Engineering, AI & Machine Learning, Cloud Architecture and Cybersecurity." },
      { title: "Built for Working Tech Talent", body: "Weekend live coding labs, cloud sandboxes and project-based evaluations." },
      { title: "Bridge Course Clarity", body: "Non-mathematics bachelor's holders should verify institutional bridge-module rules." },
    ],
    admissionHeading: "Online MCA admission requirements",
    admissionPoints: [
      "Recognised BCA, B.Sc (CS/IT), B.E./B.Tech, or bachelor's degree with Mathematics at 10+2 or graduation level (varies with bridge options).",
      "Prepare semester marksheets, government ID and ABC/DEB-ID documentation.",
      "Review project submission guidelines and lab infrastructure prior to enrolment.",
    ],
    eligibilityNote:
      "Some universities allow B.Com/BA graduates through mandatory introductory mathematics bridge courses.",
    universitySlugs: ["amity-university-online", "manipal-academy-of-higher-education", "ignou"],
    universitySectionTitle: "Universities listing Online MCA tracks",
    courseSlugs: ["mca", "bca", "pg-diploma-cloud"],
    courseSectionTitle: "Computing & software programmes",
    whatsappConfig: {
      kind: "course",
      courseName: "Online MCA",
      country: "India",
      studyMode: "Online",
      ctaLabel: "Enquire for Online MCA on WhatsApp",
    },
    faqs: [
      { topic: "Online MCA", q: "Is Online MCA 2 years in India?", a: "Yes, the standard MCA duration across UGC-compliant universities is two years (4 semesters)." },
      { topic: "Online MCA", q: "Can a non-IT graduate apply for Online MCA?", a: "Many institutions accept non-IT graduates provided they studied Mathematics in Class 12/graduation or complete a prescribed bridge course." },
    ],
    relatedLinks: [
      { label: "Online MCA vs Regular MCA", href: "/resources/online-mca-vs-regular-mca", description: "Compare labs, networking and career flexibility." },
      { label: "Online Universities in India", href: "/online-universities-in-india", description: "Verify UGC-DEB university status." },
      { label: "Courses Directory", href: "/courses?discipline=it-computer-applications", description: "Browse all IT & computing programmes." },
    ],
  },

  "mba-admission": {
    slug: "mba-admission",
    breadcrumbParent: { name: "Courses", path: "/courses" },
    breadcrumbLabel: "MBA Admission",
    seoTitle: "MBA Admission in India — Exams, Eligibility & Comparison",
    metaDescription:
      "Complete guide to MBA admission in India covering Regular MBA, PGDM, Executive MBA and Online MBA, accepted entrance exams and timelines.",
    eyebrow: "Postgraduate Management",
    h1: "MBA Admission in India: Exams, Formats & Shortlisting",
    intro:
      "Compare full-time campus MBA, autonomous PGDM, Executive MBA and Online MBA routes across eligibility criteria, test calendars and learning outcomes.",
    tone: "mist",
    image: { src: "/images/hero-campus.jpg", alt: "Graduates preparing for MBA and PGDM admissions in India" },
    overviewHeading: "Choosing the right MBA format in India",
    overviewParagraphs: [
      "Management aspirants often treat all MBA pathways interchangeably, yet campus MBA (university degree), PGDM (AICTE-approved autonomous diploma), Executive MBA and Online MBA differ across admission tests, peer profiles and weekly commitment.",
      "Clarify whether you are aiming for an immersive two-year career reset or flexible progression while staying employed.",
    ],
    keyHighlights: [
      { title: "Entrance Exam Matrix", body: "CAT, XAT, CMAT, NMAT, SNAP, MAT and CUET-PG cover different university pools." },
      { title: "Final-Year Eligibility", body: "Final-year undergraduates can apply provisionally subject to graduation completion deadlines." },
      { title: "Selection Rounds", body: "Shortlisted candidates typically clear Written Ability Test (WAT), Group Discussion or Personal Interview." },
    ],
    admissionHeading: "MBA admission preparation roadmap",
    admissionPoints: [
      "Target core national exams (CAT/XAT/CUET-PG) alongside state/university tests.",
      "Verify graduation percentage rules (generally 50% aggregate; institutional relaxations apply).",
      "Compare total cost including tuition, hostel, exam and immersion charges before choosing.",
    ],
    eligibilityNote:
      "Exact cutoffs, sectional weights and work-experience points vary per B-school or university.",
    universitySlugs: ["university-of-delhi", "manipal-academy-of-higher-education", "amity-university-online"],
    universitySectionTitle: "Universities listing MBA programmes",
    courseSlugs: ["mba-general-management", "online-mba", "executive-mba"],
    courseSectionTitle: "Compare MBA programmes",
    whatsappConfig: {
      kind: "course",
      courseName: "MBA Admission in India",
      country: "India",
      studyMode: "On-campus / Online",
      ctaLabel: "Discuss MBA Shortlist on WhatsApp",
    },
    faqs: [
      { topic: "MBA admission", q: "Which MBA format is better for freshers vs working professionals?", a: "Fresh graduates seeking full-time peer immersion typically target On-campus MBA; professionals with 2–5+ years often prefer Executive or Online MBA formats." },
      { topic: "MBA admission", q: "Does Yuktaro guarantee admission or placement packages?", a: "No. We assist with comparison, eligibility clarity and application preparation without false placement or admission promises." },
    ],
    relatedLinks: [
      { label: "MBA Eligibility Requirements", href: "/resources/mba-admission-eligibility-and-requirements-in-india", description: "Detailed breakdown of cutoffs & exams." },
      { label: "MBA vs Executive MBA", href: "/resources/mba-vs-executive-mba-key-differences", description: "Compare career stage & schedule." },
      { label: "Online MBA Guide", href: "/online-mba", description: "Explore flexible UGC-entitled Online MBAs." },
    ],
  },

  "bba-admission": {
    slug: "bba-admission",
    breadcrumbParent: { name: "Courses", path: "/courses" },
    breadcrumbLabel: "BBA Admission",
    seoTitle: "BBA Admission in India — Eligibility After Class 12 & Top Routes",
    metaDescription:
      "Everything Class 12 students and parents need to know about BBA admission in India: stream rules, CUET-UG/IPMAT exams, duration and next steps.",
    eyebrow: "Undergraduate Management",
    h1: "BBA Admission in India: Guide for Class 12 Students",
    intro:
      "Understand Bachelor of Business Administration eligibility across Commerce, Science and Humanities streams, entrance tests and college selection checks.",
    tone: "mist",
    image: { src: "/images/study-india.jpg", alt: "Undergraduate students comparing BBA and management degree options" },
    overviewHeading: "Is a BBA right after Class 12?",
    overviewParagraphs: [
      "The 3-year (or 4-year Honours under NEP frameworks) Bachelor of Business Administration introduces accounting, finance, marketing, economics and organisational operations early.",
      "Class 12 students from any stream (Commerce, Arts or Science) are typically eligible, though some institutions require Mathematics/Applied Maths for specific Finance or Analytics specialisations.",
    ],
    keyHighlights: [
      { title: "Any Class 12 Stream", body: "Open across Commerce, Science and Humanities from recognised boards." },
      { title: "Entrance Routes", body: "Includes CUET-UG, IPMAT/JIPMAT, SET, NPAT and university merit lists." },
      { title: "Clear Postgraduate Bridges", body: "Prepares graduates for MBA, PGDM, M.Com or professional finance paths." },
    ],
    admissionHeading: "How to plan BBA admissions cleanly",
    admissionPoints: [
      "Verify CUET-UG domain/general test subject mapping for central universities.",
      "Compare 3-year standard BBA vs 4-year Honours curricula.",
      "Check city living costs, internship structure and verified institutional fee policies.",
    ],
    eligibilityNote:
      "Class 12 minimum percentage rules and Mathematics prerequisites vary by university.",
    universitySlugs: ["university-of-delhi", "manipal-academy-of-higher-education", "amity-university-online"],
    universitySectionTitle: "Universities offering management UG routes",
    courseSlugs: ["bba", "bcom", "bca"],
    courseSectionTitle: "Undergraduate business & computing options",
    whatsappConfig: {
      kind: "course",
      courseName: "BBA Admission",
      country: "India",
      studyMode: "On-campus / Online",
      ctaLabel: "Get BBA Guidance on WhatsApp",
    },
    faqs: [
      { topic: "BBA admission", q: "Do I need Commerce in Class 12 for BBA?", a: "Usually no. Most universities accept Commerce, Science and Arts students alike, though certain quantitative/finance specialisations may require Class 12 Mathematics." },
      { topic: "BBA admission", q: "How does BBA compare with B.Com?", a: "BBA focuses more broadly on management, operations, marketing and HR, while B.Com goes deeper into accounting, taxation and statutory commerce." },
    ],
    relatedLinks: [
      { label: "Choose a Course After Class 12", href: "/resources/how-to-choose-a-course-after-class-12", description: "Practical decision steps for Class 12." },
      { label: "Student Guidance Page", href: "/students", description: "Explore full Class 10 & 12 counselling support." },
      { label: "Compare Courses", href: "/compare", description: "Compare BBA vs B.Com vs BCA." },
    ],
  },

  "study-in-uk": {
    slug: "study-in-uk",
    breadcrumbParent: { name: "Study Abroad", path: "/study-abroad" },
    breadcrumbLabel: "Study in UK",
    seoTitle: "Study in UK for Indian Students — Universities, Intakes & Visa Links",
    metaDescription:
      "Guide to studying in the UK from India: 1-year Master's & UG honours courses, September/January intakes, English requirements and official GOV.UK visa link.",
    eyebrow: "International Study · United Kingdom",
    h1: "Study in the UK for Indian Students",
    intro:
      "Explore one-year taught Master's degrees and three-year undergraduate honours pathways in the United Kingdom with transparent preparation steps and official visa links.",
    tone: "navy",
    image: { src: "/images/study-abroad.jpg", alt: "Historic and modern university courtyard in the United Kingdom" },
    overviewHeading: "Why Indian applicants compare UK universities",
    overviewParagraphs: [
      "UK universities offer concentrated 1-year postgraduate Master's degrees (MSc, MBA, MA, LLM) alongside 3-year undergraduate honours degrees (4 years in Scotland or with placement years). Main intakes open for September/October alongside selected January cohorts.",
      "Early preparation ensures strong Statements of Purpose, academic references and timely Confirmation of Acceptance for Studies (CAS) issuance.",
    ],
    keyHighlights: [
      { title: "1-Year Taught Master's", body: "Concentrated postgraduate structure across computing, business, health and engineering." },
      { title: "UCAS & Direct PG Portals", body: "Undergraduate applications route via UCAS; postgraduate courses open directly on university portals." },
      { title: "Official Visa Verification", body: "Check CAS, English proof and IHS charges strictly on GOV.UK." },
    ],
    admissionHeading: "UK university application checklist for Indian students",
    admissionPoints: [
      "Recognised Class 12 (CBSE/ISC/State Boards) for UG or recognised bachelor's degree for PG.",
      "English language scores (IELTS Academic, PTE, TOEFL — or university-accepted Class 12 English waivers where valid).",
      "Prepare SOP, academic references, CV and verified financial funds held per official UKVI rules.",
    ],
    eligibilityNote:
      "Academic cutoffs, English waivers and CAS issuance rules rest solely with each UK institution and UKVI.",
    officialLinks: [
      { label: "Official GOV.UK Student Visa", url: "https://www.gov.uk/student-visa" },
      { label: "The University of Manchester", url: "https://www.manchester.ac.uk" },
    ],
    universitySlugs: ["university-of-manchester"],
    universitySectionTitle: "Verified UK university profile",
    courseSlugs: ["ms-computer-science", "mba-general-management"],
    courseSectionTitle: "Popular Master's pathways for the UK",
    whatsappConfig: {
      kind: "course",
      courseName: "Study in UK (UG / Master's / MBA)",
      country: "United Kingdom",
      studyMode: "On-campus",
      ctaLabel: "Enquire for UK Admissions on WhatsApp",
    },
    faqs: [
      { topic: "Study in UK", q: "When do UK September intake applications open?", a: "Most UK universities open applications between September and November of the preceding year; competitive courses can close early." },
      { topic: "Study in UK", q: "Does Yuktaro guarantee UK admission or visa approval?", a: "No. Offer letters depend on universities and Student Visa decisions rest strictly with UK Visas and Immigration (UKVI)." },
    ],
    relatedLinks: [
      { label: "UK Admission Process Guide", href: "/resources/study-in-uk-admission-process-indian-students", description: "Detailed UCAS, CAS & timeline guide." },
      { label: "Study Abroad Hub", href: "/study-abroad", description: "Compare UK with Canada, Australia & Germany." },
      { label: "Study in Canada", href: "/study-in-canada", description: "Explore Canadian university pathways." },
    ],
  },

  "study-in-canada": {
    slug: "study-in-canada",
    breadcrumbParent: { name: "Study Abroad", path: "/study-abroad" },
    breadcrumbLabel: "Study in Canada",
    seoTitle: "Study in Canada for Indian Students — Universities, Permits & Requirements",
    metaDescription:
      "Explore public universities in Canada, Fall & Winter intakes, Provincial Attestation Letters (PAL) and official IRCC Study Permit links.",
    eyebrow: "International Study · Canada",
    h1: "Study in Canada for Indian Students",
    intro:
      "Understand Canadian research universities, co-op degrees, Fall/Winter application timelines and official IRCC Study Permit requirements.",
    tone: "navy",
    image: { src: "/images/study-abroad.jpg", alt: "Canadian university campus pathway in autumn light" },
    overviewHeading: "How Canadian higher education is structured",
    overviewParagraphs: [
      "Canadian institutions include major research universities offering 4-year bachelor's and 1.5–2 year Master's degrees alongside public colleges offering applied graduate certificates and co-op work placements.",
      "Because Designated Learning Institution (DLI) rules, Provincial Attestation Letters (PAL) and study permit caps update periodically, verify policy changes directly on IRCC Canada before applying.",
    ],
    keyHighlights: [
      { title: "Public University Research", body: "Globally recognised engineering, CS, life sciences and commerce programmes." },
      { title: "Co-op & Experiential Options", body: "Selected undergraduate and graduate tracks integrate structured work terms." },
      { title: "Official IRCC Guidance", body: "Check DLI numbers, PAL rules and financial minimums straight on canada.ca." },
    ],
    admissionHeading: "Canada preparation essentials for Indian applicants",
    admissionPoints: [
      "Confirm 4-year vs 3-year Indian bachelor's degree equivalence for graduate schools.",
      "Book IELTS Academic or TOEFL ahead of early Fall (Sept) / Winter (Jan) deadlines.",
      "Track official IRCC financial proof and DLI letter of acceptance verification steps.",
    ],
    eligibilityNote:
      "Canadian graduate admission cutoffs and PAL requirements vary by province and institution.",
    officialLinks: [
      { label: "Official IRCC Canada Study Permit", url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html" },
      { label: "University of Toronto", url: "https://www.utoronto.ca" },
    ],
    universitySlugs: ["university-of-toronto"],
    universitySectionTitle: "Verified Canadian university profile",
    courseSlugs: ["ms-computer-science", "btech-computer-science"],
    courseSectionTitle: "Relevant engineering & graduate tracks",
    whatsappConfig: {
      kind: "course",
      courseName: "Study in Canada (UG / MS / Graduate)",
      country: "Canada",
      studyMode: "On-campus",
      ctaLabel: "Enquire for Canada on WhatsApp",
    },
    faqs: [
      { topic: "Study in Canada", q: "Which intake is largest in Canada?", a: "The September (Fall) intake offers the widest selection of programmes and scholarships, followed by January (Winter)." },
      { topic: "Study in Canada", q: "How do I verify Designated Learning Institutions (DLI)?", a: "Check the official IRCC DLI directory directly on canada.ca before paying any tuition deposit." },
    ],
    relatedLinks: [
      { label: "Canada Complete Admission Guide", href: "/resources/study-in-canada-complete-admission-guide", description: "Timeline, DLI and document preparation." },
      { label: "Study in UK", href: "/study-in-uk", description: "Compare 1-year UK Master's vs Canada." },
      { label: "Study Abroad Guide", href: "/study-abroad", description: "Compare all supported countries." },
    ],
  },

  "study-in-australia": {
    slug: "study-in-australia",
    breadcrumbParent: { name: "Study Abroad", path: "/study-abroad" },
    breadcrumbLabel: "Study in Australia",
    seoTitle: "Study in Australia for Indian Students — Universities, Intakes & Subclass 500",
    metaDescription:
      "Compare Australian universities, February & July intakes, Confirmation of Enrolment (CoE), Genuine Student rules and official Home Affairs visa links.",
    eyebrow: "International Study · Australia",
    h1: "Study in Australia for Indian Students",
    intro:
      "Explore Australian undergraduate and postgraduate Master's programmes across engineering, computing, health sciences and business with transparent visa resource links.",
    tone: "navy",
    image: { src: "/images/study-abroad.jpg", alt: "University architecture representing higher education in Australia" },
    overviewHeading: "Planning Australian university admissions",
    overviewParagraphs: [
      "Australian universities follow two primary semester intakes — Semester 1 (February/March) and Semester 2 (July). Postgraduate coursework Master's typically span 1.5 to 2 years across technology, business, nursing and sciences.",
      "Applicants must satisfy institutional academic parity, English proficiency, Genuine Student (GS) criteria and Overseas Student Health Cover (OSHC).",
    ],
    keyHighlights: [
      { title: "February & July Intakes", body: "Aligned cleanly after Indian board and spring university graduations." },
      { title: "CoE & OSHC Steps", body: "Accept conditional/full offers and arrange health cover before Subclass 500 lodgement." },
      { title: "Official Home Affairs Source", body: "Verify Genuine Student questions and financial capacities directly on immi.homeaffairs.gov.au." },
    ],
    admissionHeading: "Key preparation items for Australia",
    admissionPoints: [
      "Check Section/University grading conversions and subject prerequisites.",
      "Prepare IELTS Academic, PTE Academic or TOEFL iBT scores meeting programme bands.",
      "Draft genuine academic motivation statements aligning prior study with target courses.",
    ],
    eligibilityNote:
      "Genuine Student assessments and visa conditions are evaluated solely by Australia's Department of Home Affairs.",
    officialLinks: [
      { label: "Australia Student Visa Subclass 500", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500" },
      { label: "Study at The University of Melbourne", url: "https://study.unimelb.edu.au" },
    ],
    universitySlugs: ["university-of-melbourne"],
    universitySectionTitle: "Verified Australian university profile",
    courseSlugs: ["ms-computer-science", "mba-general-management"],
    courseSectionTitle: "Popular graduate options",
    whatsappConfig: {
      kind: "course",
      courseName: "Study in Australia (UG / MS / MBA)",
      country: "Australia",
      studyMode: "On-campus",
      ctaLabel: "Enquire for Australia on WhatsApp",
    },
    faqs: [
      { topic: "Study in Australia", q: "What is Confirmation of Enrolment (CoE)?", a: "A CoE is the official document issued by an Australian education provider confirming acceptance and tuition deposit, required before lodging a Subclass 500 visa." },
      { topic: "Study in Australia", q: "Can Indian 3-year bachelor graduates apply for Australian Master's?", a: "Many Australian universities accept NAAC-accredited or Division I 3-year Indian degrees for selected Master's programmes, while some courses require 4-year honours parity." },
    ],
    relatedLinks: [
      { label: "Complete Guide to Studying Abroad", href: "/resources/complete-guide-to-studying-abroad-for-indian-students", description: "Compare global timelines from India." },
      { label: "Study in Germany", href: "/study-in-germany", description: "Compare engineering options in Germany." },
      { label: "Study Abroad Overview", href: "/study-abroad", description: "View all 4 supported destinations." },
    ],
  },

  "study-in-germany": {
    slug: "study-in-germany",
    breadcrumbParent: { name: "Study Abroad", path: "/study-abroad" },
    breadcrumbLabel: "Study in Germany",
    seoTitle: "Study in Germany for Indian Students — Eligibility, APS & Public Universities",
    metaDescription:
      "Guide to studying in Germany from India: English-taught Master's & engineering tracks, APS certificate verification, Winter/Summer intakes and official visa links.",
    eyebrow: "International Study · Germany",
    h1: "Study in Germany for Indian Students",
    intro:
      "Understand German technical and applied sciences universities, English-taught STEM Master's routes, APS India certificate timelines and official student visa resources.",
    tone: "navy",
    image: { src: "/images/study-abroad.jpg", alt: "European technical university campus architecture" },
    overviewHeading: "What Indian students must plan for Germany",
    overviewParagraphs: [
      "Germany is widely chosen for engineering, computer science, automotive, data science and management — including many English-taught Master's programmes at public universities. Main admission windows follow Winter Semester (October start) and Summer Semester (April start).",
      "Crucially, Indian applicants must obtain APS India academic verification before submitting German student visa applications and often before applying through uni-assist or direct university portals.",
    ],
    keyHighlights: [
      { title: "Mandatory APS Verification", body: "Start APS India document verification months before application portals close." },
      { title: "Winter & Summer Intakes", body: "Winter Semester (Oct) offers the broadest course availability; deadlines commonly fall in Spring." },
      { title: "Direct Official Portals", body: "Verify semester fees, tuition rules (such as Bavaria/Baden-Württemberg rules) on university sites." },
    ],
    admissionHeading: "Germany application essentials",
    admissionPoints: [
      "Check if direct German bachelor entry requires JEE Advanced / Studienkolleg (13-year schooling parity).",
      "Verify credit equivalence (ECTS / subject module overlap) for German technical Master's programmes.",
      "Prepare IELTS/TOEFL (for English tracks) or TestDaF/Goethe (for German tracks) plus blocked account proof for visa.",
    ],
    eligibilityNote:
      "Tuition waivers and semester contributions differ across German federal states and institutions — always check official university sites directly.",
    officialLinks: [
      { label: "German Missions India Student Visa", url: "https://india.diplo.de/in-en/service/-/2531188" },
      { label: "Technical University of Munich (TUM)", url: "https://www.tum.de" },
    ],
    universitySlugs: ["technical-university-of-munich"],
    universitySectionTitle: "Verified German university profile",
    courseSlugs: ["ms-computer-science", "mtech-data-science", "btech-mechanical"],
    courseSectionTitle: "STEM & engineering programmes",
    whatsappConfig: {
      kind: "course",
      courseName: "Study in Germany (MS / Engineering)",
      country: "Germany",
      studyMode: "On-campus",
      ctaLabel: "Enquire for Germany on WhatsApp",
    },
    faqs: [
      { topic: "Study in Germany", q: "Why is the APS certificate important for Indian students?", a: "The Academic Evaluation Centre (APS) verifies the authenticity of Indian academic records and is mandatory for German student visa applications." },
      { topic: "Study in Germany", q: "Are all courses in Germany taught in German?", a: "No. Many Master's programmes in engineering, IT and management are taught fully in English, though learning basic German helps significantly with daily life." },
    ],
    relatedLinks: [
      { label: "Study in Germany Detailed Guide", href: "/resources/study-in-germany-courses-eligibility-requirements", description: "APS, ECTS & blocked account basics." },
      { label: "Study in UK", href: "/study-in-uk", description: "Compare Germany vs UK Master's." },
      { label: "Study Abroad Hub", href: "/study-abroad", description: "View all international routes." },
    ],
  },
};
