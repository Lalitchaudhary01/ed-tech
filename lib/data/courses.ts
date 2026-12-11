// DEMO DATA. Programme names are generic and eligibility is typical, not
// institution-specific. Replace with verified records before launch.
// `fee` stays undefined until a figure is verified and date-stamped.

import type { DisciplineSlug, Level, Mode } from "./categories";
import { universities } from "./universities";

export type Course = {
  slug: string;
  title: string;
  level: Level;
  discipline: DisciplineSlug;
  modes: Mode[];
  months: number;
  universities: string[];
  overview: string;
  eligibility: string;
  featured?: boolean;
  fee?: { label: string; verifiedOn: string };
};

const U = {
  mgmt: "aravali-institute-of-management",
  tech: "sahyadri-university-of-technology",
  state: "kaveri-state-university",
  health: "gomti-institute-of-health-sciences",
  law: "narmada-school-of-law",
  open: "brahmaputra-open-university",
  comm: "chambal-university-of-commerce",
  design: "hooghly-design-academy",
  online: "deccan-online-university",
  comp: "yamuna-institute-of-computing",
  arts: "periyar-arts-and-science-college",
  exec: "sabarmati-executive-school",
};

const typicalEligibility: Record<Level, string> = {
  Certificate: "Usually Class 12 or equivalent. Some certificates accept Class 10 or work experience.",
  Diploma: "Class 10 or Class 12 pass, depending on the diploma. Confirm with the institution.",
  Undergraduate: "Class 12 pass from a recognised board, often with subject or minimum-mark requirements.",
  Postgraduate: "A recognised bachelor's degree. Some programmes also ask for an entrance score or work experience.",
  "Executive programme": "A bachelor's degree plus several years of work experience. Exact threshold varies by programme.",
};

type Row = [
  slug: string,
  title: string,
  level: Level,
  discipline: DisciplineSlug,
  modes: Mode[],
  months: number,
  unis: string[],
  overview: string,
  featured?: boolean,
  eligibility?: string,
];

const rows: Row[] = [
  ["mba-general-management", "MBA in General Management", "Postgraduate", "management", ["On-campus", "Hybrid"], 24, [U.mgmt, U.exec],
    "A two-year management degree covering finance, marketing, operations and people management, with electives to specialise.", true,
    "Bachelor's degree in any discipline. Many institutes also consider CAT, XAT, CMAT or similar scores."],
  ["executive-mba", "Executive MBA", "Executive programme", "management", ["Hybrid", "Online"], 15, [U.exec, U.mgmt],
    "A management programme designed for working managers, delivered on weekends or in blended sessions.", true],
  ["online-mba", "Online MBA", "Postgraduate", "management", ["Online"], 24, [U.online],
    "A fully online MBA with live sessions and recorded content, built around a working professional's schedule.", true,
    "Bachelor's degree. Work experience requirements differ by institution."],
  ["bba", "BBA (Bachelor of Business Administration)", "Undergraduate", "management", ["On-campus"], 36, [U.mgmt, U.comm],
    "An undergraduate introduction to business: accounting, economics, marketing and organisational behaviour."],
  ["pgdm-marketing", "PGDM in Marketing", "Postgraduate", "management", ["On-campus"], 24, [U.mgmt],
    "A postgraduate diploma focused on brand, consumer behaviour, sales and digital marketing."],
  ["btech-computer-science", "B.Tech in Computer Science and Engineering", "Undergraduate", "engineering-technology", ["On-campus"], 48, [U.tech],
    "A four-year engineering degree covering programming, algorithms, systems and electives such as AI or cybersecurity.", true,
    "Class 12 with Physics and Mathematics. Admission often depends on JEE Main or a state entrance test."],
  ["btech-mechanical", "B.Tech in Mechanical Engineering", "Undergraduate", "engineering-technology", ["On-campus"], 48, [U.tech, U.state],
    "Core mechanical engineering: design, thermodynamics, manufacturing and materials.", false,
    "Class 12 with Physics and Mathematics. Entrance requirements vary by institution and state."],
  ["btech-electronics", "B.Tech in Electronics and Communication", "Undergraduate", "engineering-technology", ["On-campus"], 48, [U.tech],
    "Study of circuits, embedded systems, signal processing and communication networks.", false,
    "Class 12 with Physics and Mathematics. Entrance requirements vary."],
  ["diploma-civil-engineering", "Diploma in Civil Engineering", "Diploma", "engineering-technology", ["On-campus"], 36, [U.state],
    "A three-year technical diploma in construction, surveying and structural basics."],
  ["mtech-data-science", "M.Tech in Data Science", "Postgraduate", "engineering-technology", ["On-campus", "Hybrid"], 24, [U.tech],
    "An advanced programme in statistics, machine learning and data engineering.", false,
    "B.E. or B.Tech in a relevant branch. GATE score may be considered."],
  ["bsc-nursing", "B.Sc Nursing", "Undergraduate", "medical-allied-health", ["On-campus"], 48, [U.health],
    "A four-year nursing degree with classroom, laboratory and clinical training.", false,
    "Class 12 with Physics, Chemistry and Biology. Nursing regulator rules apply."],
  ["b-pharm", "B.Pharm (Bachelor of Pharmacy)", "Undergraduate", "medical-allied-health", ["On-campus"], 48, [U.health],
    "A pharmacy degree covering pharmaceutics, pharmacology and drug regulation.", false,
    "Class 12 with Physics, Chemistry and Mathematics or Biology. Regulator rules apply."],
  ["bmlt", "B.Sc Medical Laboratory Technology", "Undergraduate", "medical-allied-health", ["On-campus"], 36, [U.health],
    "Training in diagnostic lab techniques, pathology and clinical sample handling."],
  ["diploma-paramedical", "Diploma in Paramedical Sciences", "Diploma", "medical-allied-health", ["On-campus"], 24, [U.health],
    "A shorter route into allied health roles such as emergency care or radiology assistance."],
  ["ba-llb", "BA LLB (Integrated)", "Undergraduate", "law", ["On-campus"], 60, [U.law],
    "A five-year integrated programme combining arts subjects with core law.", false,
    "Class 12 from a recognised board. Admission is commonly through CLAT or a similar law entrance test."],
  ["llb", "LLB (Three-Year)", "Undergraduate", "law", ["On-campus"], 36, [U.law],
    "A law degree for graduates covering constitutional, criminal and contract law.", false,
    "Bachelor's degree in any discipline from a recognised university."],
  ["llm", "LLM (Master of Laws)", "Postgraduate", "law", ["On-campus"], 12, [U.law],
    "An advanced law degree with specialisation options such as corporate or constitutional law.", false,
    "LLB degree. Entrance test or merit-based selection depending on the institution."],
  ["bcom", "B.Com (Bachelor of Commerce)", "Undergraduate", "commerce-finance", ["On-campus", "Distance"], 36, [U.comm, U.open, U.arts],
    "A three-year commerce degree covering accounting, business law, economics and taxation.", true],
  ["mcom", "M.Com (Master of Commerce)", "Postgraduate", "commerce-finance", ["On-campus", "Distance"], 24, [U.comm, U.open],
    "Advanced study in accounting, finance and business research."],
  ["bcom-accounting-finance", "B.Com in Accounting and Finance", "Undergraduate", "commerce-finance", ["On-campus"], 36, [U.comm],
    "A commerce degree with a stronger accounting and financial-analysis focus."],
  ["ba-english", "BA in English", "Undergraduate", "arts-humanities", ["On-campus", "Distance"], 36, [U.arts, U.open],
    "Literature, language and critical writing across periods and regions."],
  ["ba-psychology", "BA in Psychology", "Undergraduate", "arts-humanities", ["On-campus"], 36, [U.arts, U.state],
    "An introduction to human behaviour, research methods and counselling basics."],
  ["ma-economics", "MA in Economics", "Postgraduate", "arts-humanities", ["On-campus", "Distance"], 24, [U.state, U.open],
    "Micro and macroeconomics, econometrics and policy analysis."],
  ["bsc-physics", "B.Sc in Physics", "Undergraduate", "science", ["On-campus"], 36, [U.state, U.arts],
    "Foundational physics with laboratory work and mathematics.", false,
    "Class 12 with Physics and Mathematics."],
  ["bsc-biotechnology", "B.Sc in Biotechnology", "Undergraduate", "science", ["On-campus"], 36, [U.state],
    "Cell biology, genetics and laboratory techniques with applications in industry and research."],
  ["msc-chemistry", "M.Sc in Chemistry", "Postgraduate", "science", ["On-campus"], 24, [U.state],
    "Advanced organic, inorganic and physical chemistry with research components."],
  ["bca", "BCA (Bachelor of Computer Applications)", "Undergraduate", "it-computer-applications", ["On-campus", "Online"], 36, [U.comp, U.online],
    "A three-year computing degree covering programming, databases and web technologies.", true],
  ["mca", "MCA (Master of Computer Applications)", "Postgraduate", "it-computer-applications", ["On-campus", "Online", "Hybrid"], 24, [U.comp, U.online],
    "Advanced software development, systems and applied computing.", false,
    "Bachelor's degree, typically with mathematics at school or university level."],
  ["pg-diploma-cloud", "PG Diploma in Cloud Computing", "Diploma", "it-computer-applications", ["Online", "Hybrid"], 12, [U.comp],
    "A one-year diploma on cloud infrastructure, deployment and security fundamentals.", false,
    "Bachelor's degree. Prior IT exposure helps but is not always required."],
  ["bdes-communication", "B.Des in Communication Design", "Undergraduate", "design-creative-arts", ["On-campus"], 48, [U.design],
    "A four-year design degree covering visual communication, typography and interaction.", false,
    "Class 12 in any stream. A design aptitude test or portfolio review is common."],
  ["ba-animation-media", "BA in Animation and Media", "Undergraduate", "design-creative-arts", ["On-campus"], 36, [U.design],
    "Animation, film and digital media production with studio projects."],
  ["diploma-ux-design", "Diploma in UX Design", "Diploma", "design-creative-arts", ["On-campus", "Online"], 12, [U.design],
    "A focused diploma on user research, interaction design and prototyping."],
  ["ba-distance", "BA (Distance Learning)", "Undergraduate", "online-distance", ["Distance"], 36, [U.open],
    "A flexible arts degree delivered through study material, assignments and periodic contact sessions."],
  ["ma-distance-public-admin", "MA in Public Administration (Distance)", "Postgraduate", "online-distance", ["Distance"], 24, [U.open],
    "A distance postgraduate programme on governance, policy and public institutions."],
  ["cert-digital-marketing", "Certificate in Digital Marketing", "Certificate", "professional-programmes", ["Online"], 6, [U.online],
    "A short programme on search, social, content and analytics fundamentals.", false,
    "Class 12 or equivalent. No prior experience required."],
  ["cert-project-management", "Certificate in Project Management", "Certificate", "professional-programmes", ["Online", "Hybrid"], 6, [U.exec, U.online],
    "Planning, scheduling, risk and stakeholder management for new or aspiring project managers."],
  ["cert-business-analytics", "Certificate in Business Analytics", "Certificate", "professional-programmes", ["Online"], 9, [U.online, U.exec],
    "Spreadsheets, SQL and visualisation for business decision-making."],
];

export const courses: Course[] = rows.map(
  ([slug, title, level, discipline, modes, months, unis, overview, featured, eligibility]) => ({
    slug, title, level, discipline, modes, months, universities: unis, overview, featured,
    eligibility: eligibility ?? typicalEligibility[level],
  }),
);

export const getCourse = (slug: string) => courses.find((c) => c.slug === slug);

export const courseLocations = (c: Course) =>
  Array.from(new Set(c.universities.map((s) => universities.find((u) => u.slug === s)?.state).filter(Boolean))) as string[];

export const relatedCourses = (c: Course, n = 3) =>
  courses
    .filter((x) => x.slug !== c.slug)
    .sort((a, b) => Number(b.discipline === c.discipline) - Number(a.discipline === c.discipline) || Number(b.level === c.level) - Number(a.level === c.level))
    .slice(0, n);
