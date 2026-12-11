export type Faq = { q: string; a: string; topic: string };

export const faqs: Faq[] = [
  { topic: "Career counselling", q: "What happens in a career counselling session?",
    a: "We start with your background, interests and goals. Then we talk through realistic options, what each needs in eligibility, time and cost, and agree what to do next. You decide whether to proceed." },
  { topic: "Course selection", q: "I don't know which course to choose. Where do I start?",
    a: "Start with the enquiry form and tell us what you enjoy, your current qualification and any constraints. A counsellor will narrow the field to a few courses and explain why each fits or does not." },
  { topic: "University selection", q: "How do you decide which universities to suggest?",
    a: "We look at your eligibility, preferred mode and location, budget and goals first. If an institution is one of our partners, we say so on its page and on the call. Partnership never replaces suitability." },
  { topic: "Admission assistance", q: "What does admission assistance include?",
    a: "Help with choosing programmes, preparing documents, completing forms, tracking deadlines and following up with the institution. The admission decision always rests with the institution." },
  { topic: "Eligibility", q: "How do I know if I'm eligible for a programme?",
    a: "Eligibility depends on the institution and programme. Course pages show typical requirements, and a counsellor will confirm the exact criteria for the institutions you shortlist." },
  { topic: "Counselling fees", q: "Do you charge for counselling?",
    a: "Our fee policy is explained on your first call, before you commit to anything. We will not ask you to pay anything without telling you what it covers." },
  { topic: "Online and distance education", q: "Are online and distance degrees valid?",
    a: "Recognition depends on the institution and the regulator's approvals at the time of enrolment. We help you check this for your purpose, such as jobs, higher study or government roles, before you decide." },
  { topic: "Working professional programmes", q: "Can I study while working full time?",
    a: "Yes, many programmes are designed for it: online, weekend or blended formats. We compare time commitment, schedule and expected workload so you can judge whether it is manageable." },
  { topic: "Guarantees", q: "Can you guarantee admission, a job or a salary increase?",
    a: "No. We provide guidance and application support. Admissions, placements and career outcomes depend on the institution, the market and your own effort, and nobody can promise them." },
];

export const faqByTopics = (topics: string[]) => faqs.filter((f) => topics.includes(f.topic));

export type Testimonial = { name: string; role: string; quote: string; placeholder: boolean };
// Admin-managed content slot. Replace placeholders with permissioned testimonials only.
export const testimonials: Testimonial[] = [
  { name: "Student name", role: "Course and city", quote: "Placeholder. A genuine, permissioned student testimonial will appear here.", placeholder: true },
  { name: "Parent name", role: "City", quote: "Placeholder. A genuine, permissioned parent testimonial will appear here.", placeholder: true },
  { name: "Professional name", role: "Role and company", quote: "Placeholder. A genuine, permissioned professional testimonial will appear here.", placeholder: true },
];

export type Article = { slug: string; title: string; category: string; minutes: number; summary: string; body: string[] };

export const articles: Article[] = [
  { slug: "how-to-choose-a-course-after-class-12", title: "How to choose a course after Class 12", category: "Students", minutes: 4,
    summary: "A simple order of questions that makes the decision less overwhelming.",
    body: [
      "Most students start with the college name. It is usually better to start with the course, because the course shapes what you study for the next three to five years and what you can do afterwards.",
      "Begin with three questions. What subjects do you actually enjoy spending time on? What does the eligibility look like for the courses you are curious about, including entrance exams? And what can your family realistically support in fees and location?",
      "Write down two or three courses that pass all three. Then compare institutions for each, looking at the curriculum, the admission process, the total cost and the format. Speak to people who have studied the course, not only to people selling it.",
      "A counsellor can help you pressure-test the shortlist, but the decision is yours.",
    ] },
  { slug: "online-degree-checklist", title: "Before you enrol in an online degree: a checklist", category: "Working professionals", minutes: 5,
    summary: "Seven things to confirm so the degree is useful for your goal.",
    body: [
      "Online degrees can work well for people who are employed, but they vary a lot. Before paying a fee, confirm the following.",
      "Check the institution's regulatory approvals for the specific programme and the year you will enrol. Ask whether the degree is accepted for your purpose, whether that is a promotion, a government role or further study.",
      "Ask for the weekly time commitment, the assessment format and whether exams are in person. Ask what happens if you need to pause. Get the full fee in writing, including exam and material charges.",
      "If any answer is vague, treat that as information.",
    ] },
  { slug: "mba-or-executive-mba", title: "MBA or Executive MBA: which fits you?", category: "Working professionals", minutes: 4,
    summary: "The difference is less about the title and more about where you are in your career.",
    body: [
      "A full-time MBA is usually designed for people with a few years of experience who want a broader reset, often including a career switch. An Executive MBA is designed for managers who want to continue working and add structured management training.",
      "Think about what you want from the programme: a new field, a promotion in your current one, a network or a credential. Then think about time. Executive formats ask for evenings or weekends over a long stretch.",
      "Compare eligibility, class profile, schedule and total cost across a few institutions before deciding.",
    ] },
  { slug: "understanding-course-fees", title: "How to read a course fee page", category: "Students", minutes: 3,
    summary: "Tuition is only one line. Here is what else to ask about.",
    body: [
      "A headline tuition number rarely tells the full story. Ask whether the figure is per year or for the whole programme, and whether it includes exam, hostel, material and caution deposit charges.",
      "Ask about scholarships and the rules that apply to them. Ask about the refund policy if you withdraw. Ask when the fee was last updated, because fees change between intakes.",
      "On this site, fees are shown only when they have been verified and date-stamped.",
    ] },
  { slug: "career-switch-without-starting-over", title: "Switching careers without starting over", category: "Working professionals", minutes: 5,
    summary: "Start from the skills you already have, then look for the smallest credible bridge.",
    body: [
      "Career switches feel like starting from zero, but most are closer to a lateral move with a gap to fill. List the skills you already use that transfer: analysis, client handling, writing, project coordination.",
      "Then look at the target role and identify the specific gap. It might be a certification, a short course or a postgraduate degree. The smallest credible bridge is usually better than the largest qualification.",
      "Talk to two or three people already doing the job about what the first year looks like.",
    ] },
  { slug: "documents-for-admission", title: "Documents to keep ready for admission", category: "Students", minutes: 3,
    summary: "A practical list that saves last-minute stress during application season.",
    body: [
      "Most applications ask for similar documents. Keep scanned copies ready: identity proof, date of birth proof, Class 10 and Class 12 marksheets, a passport-size photograph and a signature scan.",
      "Graduate applicants should add degree marksheets and, where relevant, work-experience letters. Some programmes ask for category or domicile certificates, so check early because these can take time to obtain.",
      "Name files clearly and keep them within upload size limits.",
    ] },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
