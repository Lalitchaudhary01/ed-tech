export type Faq = { q: string; a: string; topic: string };

export const faqs: Faq[] = [
  { topic: "Career counselling", q: "What happens in a career counselling session?",
    a: "We start with your background, interests and goals. Then we talk through realistic options, what each needs in eligibility, time and cost, and agree what to do next. You decide whether to proceed." },
  { topic: "Course selection", q: "I don't know which course to choose. Where do I start?",
    a: "Start with the enquiry form and tell us what you enjoy, your current qualification and any constraints. An advisor will narrow the field to a few courses and explain why each fits or does not." },
  { topic: "University selection", q: "How do you decide which universities to suggest?",
    a: "We look at your eligibility, preferred mode and location, budget and goals first. If an institution is one of our partners, we say so on its page and on the call. Partnership never replaces suitability." },
  { topic: "Admission assistance", q: "What does admission assistance include?",
    a: "Help with choosing programmes, preparing documents, completing forms, tracking deadlines and following up with the institution. The admission decision always rests with the institution." },
  { topic: "Eligibility", q: "How do I know if I'm eligible for a programme?",
    a: "Eligibility depends on the institution and programme. Course pages show typical requirements, and an advisor will confirm the exact criteria for the institutions you shortlist." },
  { topic: "Counselling fees", q: "Do you charge for counselling?",
    a: "Initial guidance, course comparisons and consultation calls are free for students. Any institution-specific application fee is always paid directly to the university." },
  { topic: "Online and distance education", q: "Are online and distance degrees valid?",
    a: "Recognition depends on the institution and statutory approvals (such as UGC-DEB entitlement) for the intake year. We help you verify recognition for your specific career or further-study goal before you enrol." },
  { topic: "Working professional programmes", q: "Can I study while working full time?",
    a: "Yes, many programmes are designed for working professionals: online, weekend or hybrid formats. We compare time commitment, exam pattern and total cost before you apply." },
  { topic: "Guarantees", q: "Can you guarantee admission, a job or a salary increase?",
    a: "No. We provide guidance and application support. Admissions, placements and career outcomes depend on the institution, the market and your own effort, and nobody can promise them." },
];

export const faqByTopics = (topics: string[]) => faqs.filter((f) => topics.includes(f.topic));

export type Testimonial = { name: string; role: string; quote: string; placeholder: boolean };
export const testimonials: Testimonial[] = [
  { name: "Student name", role: "Course and city", quote: "Placeholder. A genuine, permissioned student testimonial will appear here.", placeholder: true },
  { name: "Parent name", role: "City", quote: "Placeholder. A genuine, permissioned parent testimonial will appear here.", placeholder: true },
  { name: "Professional name", role: "Role and company", quote: "Placeholder. A genuine, permissioned professional testimonial will appear here.", placeholder: true },
];

import { phase4Articles } from "./blog-phase4";

export type ArticleSection = {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  subheadings?: Array<{ title: string; body: string }>;
};

export type Article = {
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  category: string;
  minutes: number;
  summary: string;
  featured?: boolean;
  featuredImage: { src: string; alt: string };
  author: { name: string; role: string };
  publishedAt: string;
  updatedAt: string;
  sections?: ArticleSection[];
  faqs?: Array<{ q: string; a: string }>;
  body: string[];
  relatedSlugs?: string[];
  relatedCourseSlugs?: string[];
  relatedUniversitySlugs?: string[];
  relatedSeoLinks?: Array<{ label: string; href: string }>;
};

export const articles: Article[] = [
  {
    slug: "how-to-choose-the-right-university-in-india",
    title: "How to Choose the Right University in India",
    seoTitle: "How to Choose the Right University in India (Practical Checklist)",
    metaDescription:
      "A step-by-step guide for Indian students and parents to compare central, state, deemed, private and online universities before applying.",
    category: "Study in India",
    minutes: 6,
    featured: true,
    featuredImage: {
      src: "/images/study-india.jpg",
      alt: "Indian university library and courtyard where students evaluate degree options",
    },
    author: { name: "Yuktaro Editorial Desk", role: "India Admissions Research" },
    publishedAt: "2026-12-10",
    updatedAt: "2026-12-22",
    summary:
      "Move beyond marketing claims with five practical checks: statutory approvals, syllabus fit, total cost, assessment format and admission route.",
    relatedCourseSlugs: ["mba-general-management", "bba", "btech-computer-science"],
    relatedUniversitySlugs: ["university-of-delhi", "manipal-academy-of-higher-education", "ignou"],
    relatedSlugs: ["mba-admission-eligibility-and-requirements-in-india", "online-mba-vs-regular-mba-which-is-better"],
    sections: [
      {
        id: "start-with-the-programme",
        heading: "1. Decide the programme before picking the campus",
        paragraphs: [
          "Families often start by collecting names of popular universities without first locking the degree track. Because Indian undergraduate and postgraduate degrees vary sharply in syllabus depth, lab infrastructure and licensing requirements, your subject fit should always narrow the institution list — not the reverse.",
          "Write down two or three specific courses (for instance B.Tech Computer Science, BBA or B.Com Accounting) along with the entrance exams they require such as CUET, JEE Main or state CETs.",
        ],
      },
      {
        id: "verify-university-category",
        heading: "2. Understand university categories and statutory recognition",
        paragraphs: [
          "India recognises Central, State, Deemed-to-be and Private universities alongside Institutes of National Importance and autonomous colleges. Always verify recognition directly on official university portals and statutory listings (such as UGC, AICTE for technical programmes where applicable, or UGC-DEB for online and distance modes) for your exact admission year.",
        ],
        bullets: [
          "Central and State universities generally follow standardised entrance and reservation rules with subsidised tuition.",
          "Deemed and Private universities run independent entrance or merit intakes with wider fee bands.",
          "Online and open universities require explicit UGC-DEB entitlement for online/distance delivery.",
        ],
      },
      {
        id: "read-the-full-cost",
        heading: "3. Compare total cost, not just first-semester tuition",
        paragraphs: [
          "A headline annual fee rarely reflects the complete budget. Request a written breakup covering tuition across all years, registration, exam charges, hostel/mess or city living costs, and refund policies under institutional rules.",
        ],
      },
      {
        id: "check-pedagogy-and-assessment",
        heading: "4. Review curriculum updates, faculty access and exam format",
        paragraphs: [
          "Read the actual semester-wise subject list rather than brochure highlights. Check credit structure, internship/project requirements, lab facilities and whether attendance or semester exams align with your goals.",
        ],
      },
    ],
    body: [
      "Choosing a university in India starts with verifying your programme eligibility, statutory recognition and total degree cost rather than relying on unverified rankings.",
    ],
  },
  {
    slug: "online-mba-vs-regular-mba-which-is-better",
    title: "Online MBA vs Regular MBA: Which Is Better?",
    seoTitle: "Online MBA vs Regular MBA in India: Comparison for Students & Professionals",
    metaDescription:
      "Compare Online MBA and full-time Regular MBA across schedule flexibility, work experience, networking, fee structure and career goals.",
    category: "Working Professionals",
    minutes: 6,
    featured: true,
    featuredImage: {
      src: "/images/professionals-study.jpg",
      alt: "Working professionals comparing Online MBA and full-time management study plans",
    },
    author: { name: "Yuktaro Editorial Desk", role: "Executive & Online Advisory" },
    publishedAt: "2026-12-12",
    updatedAt: "2026-12-22",
    summary:
      "How full-time campus MBA and UGC-entitled Online MBA differ in time commitment, career outcomes, eligibility and real trade-offs.",
    relatedCourseSlugs: ["online-mba", "mba-general-management", "executive-mba"],
    relatedUniversitySlugs: ["amity-university-online", "manipal-academy-of-higher-education", "ignou"],
    relatedSlugs: ["how-working-professionals-can-continue-higher-education", "mba-admission-eligibility-and-requirements-in-india"],
    sections: [
      {
        id: "core-difference",
        heading: "1. Career stage matters more than degree label",
        paragraphs: [
          "Both Online MBA and Regular full-time MBA lead to a Master of Business Administration credential when earned from a recognised university, yet they serve two different life stages.",
          "A regular on-campus MBA fits recent graduates or professionals willing to pause work for two years for immersive case discussions, internships and full-time peer networking.",
          "An Online MBA fits working professionals who want structured management capability and a recognised postgraduate credential without leaving their current salary or relocation commitments.",
        ],
      },
      {
        id: "format-trade-offs",
        heading: "2. Schedule, exams and learning discipline",
        paragraphs: [
          "Full-time campus programmes demand weekday classroom attendance, live team projects and summer internships. Online MBAs combine weekend live faculty sessions with recorded modules and remote proctored or centre-based exams.",
        ],
        bullets: [
          "Weekly study load for an Online MBA typically requires 8–12 focused hours on evenings or weekends.",
          "Regular MBA requires full-time availability across 24 months plus relocation and living costs.",
          "Verify whether employers or regulatory bodies you target treat online and campus degrees equivalently.",
        ],
      },
      {
        id: "what-to-verify-before-enrolling",
        heading: "3. Three mandatory checks before enrolling in an Online MBA",
        paragraphs: [
          "Confirm UGC-DEB online entitlement for the current intake year directly on the official university portal, check examination logistics, and obtain the complete fee schedule including exam and convocation charges.",
        ],
      },
    ],
    body: [
      "Choosing between an Online MBA and a Regular MBA depends on whether you want a full-time career reset on campus or flexible upskilling alongside current employment.",
    ],
  },
  {
    slug: "complete-guide-to-studying-abroad-for-indian-students",
    title: "Complete Guide to Studying Abroad for Indian Students",
    seoTitle: "Study Abroad Guide for Indian Students (UK, Canada, Australia & Germany)",
    metaDescription:
      "Understand country selection, timelines, English tests, documentation, costs and official visa rules before applying abroad from India.",
    category: "Study Abroad",
    minutes: 7,
    featured: true,
    featuredImage: {
      src: "/images/study-abroad.jpg",
      alt: "International university courtyard representing study abroad pathways for Indian students",
    },
    author: { name: "Yuktaro Editorial Desk", role: "International Education Guidance" },
    publishedAt: "2026-12-14",
    updatedAt: "2026-12-22",
    summary:
      "Everything Indian UG and PG applicants need to plan 9–12 months ahead across the UK, Canada, Australia and Germany without false visa claims.",
    relatedCourseSlugs: ["ms-computer-science", "mba-general-management", "btech-computer-science"],
    relatedUniversitySlugs: ["university-of-manchester", "university-of-toronto", "university-of-melbourne", "technical-university-of-munich"],
    relatedSlugs: ["how-to-choose-the-right-university-in-india"],
    sections: [
      {
        id: "picking-a-destination",
        heading: "1. Match destination structure to your degree level",
        paragraphs: [
          "Each destination structures degrees differently. The United Kingdom offers intensive 1-year taught Master's degrees and 3-year undergraduate courses. Canada and Australia emphasise 1.5–2 year Master's programmes and co-op or practical components. Germany offers strong public technical engineering and English-taught Master's options with mandatory APS certificate verification from India.",
        ],
      },
      {
        id: "planning-your-timeline",
        heading: "2. The 12-month intake planning calendar",
        paragraphs: [
          "Starting 9 to 12 months before the September/October (Fall/Winter) or January/February intake prevents missed priority deadlines, rushed test retakes and delayed visa slots.",
        ],
        bullets: [
          "Months 12–9: Shortlist 6–8 universities, verify degree eligibility, book IELTS/TOEFL/GRE/GMAT.",
          "Months 8–6: Draft academic Statement of Purpose (SOP), gather Letters of Recommendation (LORs), complete APS for Germany if applicable.",
          "Months 5–3: Submit portal/UCAS applications, review conditional offers, check scholarship deadlines.",
          "Months 3–1: Fulfil offer conditions, verify official embassy financial requirements and submit student visa applications.",
        ],
      },
      {
        id: "visas-and-official-rules",
        heading: "3. Always rely on official government visa portals",
        paragraphs: [
          "Immigration rules, proof-of-funds amounts and post-study work rules update frequently. Never rely on verbal guarantees — verify requirements directly on GOV.UK, IRCC Canada, Australia's Department of Home Affairs or German Diplomatic Missions in India.",
        ],
      },
    ],
    body: [
      "Studying abroad successfully requires aligning degree format, academic prerequisites, verified financial budgets and official embassy visa timelines well in advance.",
    ],
  },
  {
    slug: "mba-admission-eligibility-and-requirements-in-india",
    title: "MBA Admission Eligibility and Requirements in India",
    seoTitle: "MBA Admission Eligibility & Entrance Exam Requirements in India",
    metaDescription:
      "Clear breakdown of bachelor's percentage rules, CAT/XAT/CMAT/GMAT exams, GD-PI stages and work experience for MBA and PGDM admissions.",
    category: "Students",
    minutes: 5,
    featured: true,
    featuredImage: {
      src: "/images/hero-campus.jpg",
      alt: "Graduates walking on campus preparing for postgraduate management admissions",
    },
    author: { name: "Yuktaro Editorial Desk", role: "Postgraduate Admissions Research" },
    publishedAt: "2026-12-16",
    updatedAt: "2026-12-22",
    summary:
      "What undergraduate percentage, entrance exams, interviews and documents Indian universities typically check for regular, executive and online MBAs.",
    relatedCourseSlugs: ["mba-general-management", "online-mba", "executive-mba"],
    relatedUniversitySlugs: ["university-of-delhi", "manipal-academy-of-higher-education", "amity-university-online"],
    relatedSlugs: ["online-mba-vs-regular-mba-which-is-better", "how-to-choose-the-right-university-in-india"],
    sections: [
      {
        id: "academic-qualification",
        heading: "1. Minimum undergraduate qualification",
        paragraphs: [
          "Most Indian universities require a recognised three- or four-year bachelor's degree in any discipline (arts, commerce, science, engineering or management). General category cutoffs commonly sit around 50% aggregate marks (with statutory relaxations as notified by the institution), while final-year undergraduates can usually apply provisionally.",
        ],
      },
      {
        id: "entrance-exams",
        heading: "2. Entrance tests accepted across institution types",
        paragraphs: [
          "Entrance test policies vary across central universities, private universities and autonomous PGDM institutes.",
        ],
        bullets: [
          "CAT / XAT / CMAT / MAT / ATMA: Widely accepted for full-time MBA and PGDM cohorts.",
          "CUET-PG: Used by participating central and state universities.",
          "University-specific tests / interviews: Used by several deemed, private and online MBA intakes.",
          "GMAT: Accepted at selected executive, global and international MBA programmes.",
        ],
      },
      {
        id: "selection-and-documents",
        heading: "3. Group discussions, interviews and verification documents",
        paragraphs: [
          "Keep Class 10, Class 12 and semester-wise graduation marksheets ready alongside valid entrance scorecards, government photo ID and work-experience letters (if applying to Executive MBA tracks).",
        ],
      },
    ],
    body: [
      "Understanding MBA eligibility across India means checking aggregate bachelor's marks, accepted entrance scores and programme-specific selection rounds early.",
    ],
  },
  {
    slug: "how-working-professionals-can-continue-higher-education",
    title: "How Working Professionals Can Continue Higher Education",
    seoTitle: "How Working Professionals Can Continue Higher Education Without Leaving Work",
    metaDescription:
      "Practical pathways for working professionals to complete an Online MBA, Online MCA, Executive programme or targeted certification sustainably.",
    category: "Working Professionals",
    minutes: 5,
    featured: true,
    featuredImage: {
      src: "/images/professionals-study.jpg",
      alt: "Working professionals collaborating on higher education and career upskilling",
    },
    author: { name: "Yuktaro Editorial Desk", role: "Working Professional Pathways" },
    publishedAt: "2026-12-18",
    updatedAt: "2026-12-22",
    summary:
      "How to select between Online MBA, Online MCA, weekend executive programmes and focused certifications based on workload and role goals.",
    relatedCourseSlugs: ["online-mba", "mca", "executive-mba", "cert-business-analytics"],
    relatedUniversitySlugs: ["amity-university-online", "ignou", "manipal-academy-of-higher-education"],
    relatedSlugs: ["online-mba-vs-regular-mba-which-is-better", "online-degree-checklist"],
    sections: [
      {
        id: "identify-the-gap",
        heading: "1. Diagnose whether you need a full degree or targeted skill credential",
        paragraphs: [
          "Before committing 15 to 24 months of evenings and weekends, clarify why you are studying. Moving into engineering leadership or cross-functional management often benefits from a formal Online MBA, Online MCA or Executive MBA. Filling a narrower technical gap (such as analytics or project coordination) may be served better by a 6–12 month certificate or PG diploma.",
        ],
      },
      {
        id: "audit-weekly-time",
        heading: "2. Audit your weekly study bandwidth honestly",
        paragraphs: [
          "Working professionals most commonly drop out because of underestimated weekly assignments rather than exam difficulty. Look closely at live-class attendance minimums, weekend residency travel and semester project timelines.",
        ],
      },
      {
        id: "employer-support-and-recognition",
        heading: "3. Check employer policies and statutory recognition",
        paragraphs: [
          "Some employers sponsor tuition or grant exam leave when degrees hold clear UGC-DEB entitlement or align with internal role progression. Confirm assessment schedules (remote proctored vs physical test centre) before paying fees.",
        ],
      },
    ],
    body: [
      "Working professionals can sustain higher education alongside a full-time career by matching degree format, weekly study hours and statutory approvals to their target role.",
    ],
  },
  {
    slug: "how-to-choose-a-course-after-class-12",
    title: "How to choose a course after Class 12",
    seoTitle: "How to Choose a Course After Class 12 | Decision Framework",
    metaDescription: "A simple order of questions that makes choosing an undergraduate degree after Class 12 less overwhelming.",
    category: "Students",
    minutes: 4,
    featuredImage: { src: "/images/hero-campus.jpg", alt: "Undergraduate students planning degree options after Class 12" },
    author: { name: "Yuktaro Editorial Desk", role: "Student Guidance Team" },
    publishedAt: "2026-11-20",
    updatedAt: "2026-12-22",
    summary: "A simple order of questions that makes the decision less overwhelming.",
    relatedCourseSlugs: ["bba", "bca", "btech-computer-science"],
    relatedUniversitySlugs: ["university-of-delhi", "manipal-academy-of-higher-education"],
    body: [
      "Most students start with the college name. It is usually better to start with the course, because the course shapes what you study for the next three to five years and what you can do afterwards.",
      "Begin with three questions. What subjects do you actually enjoy spending time on? What does the eligibility look like for the courses you are curious about, including entrance exams? And what can your family realistically support in fees and location?",
      "Write down two or three courses that pass all three. Then compare institutions for each, looking at the curriculum, the admission process, the total cost and the format. Speak to people who have studied the course, not only to people selling it.",
      "An advisor can help you pressure-test the shortlist, but the decision is yours.",
    ],
  },
  {
    slug: "online-degree-checklist",
    title: "Before you enrol in an online degree: a checklist",
    seoTitle: "Online Degree Verification Checklist Before You Enrol",
    metaDescription: "Seven essential checks to verify approvals, exam schedules and total fees before enrolling in an online degree.",
    category: "Working professionals",
    minutes: 5,
    featuredImage: { src: "/images/professionals-study.jpg", alt: "Learner checking online degree approvals and curriculum details" },
    author: { name: "Yuktaro Editorial Desk", role: "Online Education Advisory" },
    publishedAt: "2026-11-25",
    updatedAt: "2026-12-22",
    summary: "Seven things to confirm so the degree is useful for your goal.",
    relatedCourseSlugs: ["online-mba", "bca", "mca"],
    relatedUniversitySlugs: ["amity-university-online", "ignou"],
    body: [
      "Online degrees can work well for people who are employed, but they vary a lot. Before paying a fee, confirm the following.",
      "Check the institution's regulatory approvals for the specific programme and the year you will enrol. Ask whether the degree is accepted for your purpose, whether that is a promotion, a government role or further study.",
      "Ask for the weekly time commitment, the assessment format and whether exams are in person. Ask what happens if you need to pause. Get the full fee in writing, including exam and material charges.",
      "If any answer is vague, treat that as information.",
    ],
  },
  {
    slug: "mba-or-executive-mba",
    title: "MBA or Executive MBA: which fits you?",
    seoTitle: "MBA vs Executive MBA: Differences in Experience & Format",
    metaDescription: "The difference between a regular MBA and an Executive MBA comes down to work experience, schedule and career objective.",
    category: "Working professionals",
    minutes: 4,
    featuredImage: { src: "/images/professionals-study.jpg", alt: "Mid-career professionals evaluating Executive MBA formats" },
    author: { name: "Yuktaro Editorial Desk", role: "Management Advisory" },
    publishedAt: "2026-11-28",
    updatedAt: "2026-12-22",
    summary: "The difference is less about the title and more about where you are in your career.",
    relatedCourseSlugs: ["mba-general-management", "executive-mba", "online-mba"],
    body: [
      "A full-time MBA is usually designed for people with a few years of experience who want a broader reset, often including a career switch. An Executive MBA is designed for managers who want to continue working and add structured management training.",
      "Think about what you want from the programme: a new field, a promotion in your current one, a network or a credential. Then think about time. Executive formats ask for evenings or weekends over a long stretch.",
      "Compare eligibility, class profile, schedule and total cost across a few institutions before deciding.",
    ],
  },
  {
    slug: "understanding-course-fees",
    title: "How to read a course fee page",
    seoTitle: "How to Read a University Fee Structure & Hidden Charges",
    metaDescription: "Tuition is only one line on a fee schedule. Learn what extra charges, scholarships and refund rules to check.",
    category: "Students",
    minutes: 3,
    featuredImage: { src: "/images/study-india.jpg", alt: "Students comparing university fee sheets and budgets" },
    author: { name: "Yuktaro Editorial Desk", role: "Admissions Research" },
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-22",
    summary: "Tuition is only one line. Here is what else to ask about.",
    body: [
      "A headline tuition number rarely tells the full story. Ask whether the figure is per year or for the whole programme, and whether it includes exam, hostel, material and caution deposit charges.",
      "Ask about scholarships and the rules that apply to them. Ask about the refund policy if you withdraw. Ask when the fee was last updated, because fees change between intakes.",
      "On Yuktaro, fees are shown only when they have been verified and date-stamped.",
    ],
  },
  {
    slug: "career-switch-without-starting-over",
    title: "Switching careers without starting over",
    seoTitle: "Switching Careers Without Starting Over | Transferable Education Guide",
    metaDescription: "Start from the skills you already use, then identify the smallest credible qualification bridge to transition roles.",
    category: "Working professionals",
    minutes: 5,
    featuredImage: { src: "/images/professionals-study.jpg", alt: "Working professional planning a structured career transition" },
    author: { name: "Yuktaro Editorial Desk", role: "Career Guidance Team" },
    publishedAt: "2026-12-04",
    updatedAt: "2026-12-22",
    summary: "Start from the skills you already have, then look for the smallest credible bridge.",
    body: [
      "Career switches feel like starting from zero, but most are closer to a lateral move with a gap to fill. List the skills you already use that transfer: analysis, client handling, writing, project coordination.",
      "Then look at the target role and identify the specific gap. It might be a certification, a short course or a postgraduate degree. The smallest credible bridge is usually better than the largest qualification.",
      "Talk to two or three people already doing the job about what the first year looks like.",
    ],
  },
  {
    slug: "documents-for-admission",
    title: "Documents to keep ready for admission",
    seoTitle: "College Admission Documents Checklist for Indian Students",
    metaDescription: "A practical checklist of identity proofs, marksheets, entrance cards and category certificates to organise before applications open.",
    category: "Students",
    minutes: 3,
    featuredImage: { src: "/images/hero-campus.jpg", alt: "Student preparing documents for university admission portals" },
    author: { name: "Yuktaro Editorial Desk", role: "Student Guidance Team" },
    publishedAt: "2026-12-06",
    updatedAt: "2026-12-22",
    summary: "A practical list that saves last-minute stress during application season.",
    body: [
      "Most applications ask for similar documents. Keep scanned copies ready: identity proof, date of birth proof, Class 10 and Class 12 marksheets, a passport-size photograph and a signature scan.",
      "Graduate applicants should add degree marksheets and, where relevant, work-experience letters. Some programmes ask for category or domicile certificates, so check early because these can take time to obtain.",
      "Name files clearly and keep them within upload size limits.",
    ],
  },
  ...phase4Articles,
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
