import { courses, type Course } from "./data/courses";

export type FinderStage = "school" | "graduate" | "working";

export interface FinderGoalOption {
  id: string;
  label: string;
  description: string;
  coursesHref: string;
  guideHref: string;
  guideLabel: string;
  filterCourses: (c: Course) => boolean;
}

export const FINDER_STAGES: ReadonlyArray<{ id: FinderStage; label: string; hint: string }> = [
  { id: "school", label: "In Class 10 or 12", hint: "Choosing streams, undergraduate degrees, or diplomas" },
  { id: "graduate", label: "Graduate or final-year", hint: "Comparing postgraduate degrees or career switches" },
  { id: "working", label: "Working professional", hint: "Online, weekend, or executive study alongside work" },
];

export const FINDER_GOALS: Record<FinderStage, ReadonlyArray<FinderGoalOption>> = {
  school: [
    {
      id: "ug-degree",
      label: "Choose an undergraduate degree",
      description: "Compare 3- and 4-year degrees across management, commerce, engineering, law, and health.",
      coursesHref: "/courses?level=Undergraduate",
      guideHref: "/resources/how-to-choose-a-course-after-class-12",
      guideLabel: "How to choose a course after Class 12",
      filterCourses: (c) => c.level === "Undergraduate" && Boolean(c.featured),
    },
    {
      id: "short-diploma",
      label: "Explore job-focused diplomas & certificates",
      description: "Shorter programmes from 6 months to 3 years with clearer entry routes.",
      coursesHref: "/courses?level=Diploma",
      guideHref: "/students#eligibility",
      guideLabel: "Eligibility and fee awareness",
      filterCourses: (c) => c.level === "Diploma" || c.level === "Certificate",
    },
    {
      id: "compare-colleges",
      label: "Compare colleges and admission steps",
      description: "See full-time and open institutions side by side with transparent partner labels.",
      coursesHref: "/universities",
      guideHref: "/resources/documents-for-admission",
      guideLabel: "Documents to keep ready for admission",
      filterCourses: (c) => c.modes.includes("On-campus") && c.level === "Undergraduate",
    },
  ],
  graduate: [
    {
      id: "pg-degree",
      label: "Pick a postgraduate degree",
      description: "Compare MBA, MCA, M.Com, MA, M.Sc, and LLM formats and typical entrance tests.",
      coursesHref: "/courses?level=Postgraduate",
      guideHref: "/resources/understanding-course-fees",
      guideLabel: "How to read a course fee page",
      filterCourses: (c) => c.level === "Postgraduate",
    },
    {
      id: "switch-field",
      label: "Bridge into technology or management",
      description: "Practical transitions via MCA, Cloud Computing, Business Analytics, or MBA.",
      coursesHref: "/courses?discipline=it-computer-applications",
      guideHref: "/resources/career-switch-without-starting-over",
      guideLabel: "Switching careers without starting over",
      filterCourses: (c) => c.discipline === "it-computer-applications" || c.slug === "cert-business-analytics",
    },
    {
      id: "flexible-pg",
      label: "Study online or by distance",
      description: "Flexible degrees when relocating or working alongside postgraduate study.",
      coursesHref: "/courses?mode=Online",
      guideHref: "/resources/online-degree-checklist",
      guideLabel: "Before you enrol in an online degree",
      filterCourses: (c) => c.modes.includes("Online") || c.modes.includes("Distance"),
    },
  ],
  working: [
    {
      id: "leadership",
      label: "Move into management or leadership",
      description: "Compare Online MBA, Executive MBA, and General Management programmes.",
      coursesHref: "/courses?q=MBA",
      guideHref: "/resources/mba-or-executive-mba",
      guideLabel: "MBA or Executive MBA: which fits you?",
      filterCourses: (c) => c.discipline === "management" && (c.level === "Postgraduate" || c.level === "Executive programme"),
    },
    {
      id: "study-at-work",
      label: "Study without leaving your job",
      description: "Weekend, evening, hybrid, and fully online programmes built around work hours.",
      coursesHref: "/courses?mode=Online",
      guideHref: "/resources/online-degree-checklist",
      guideLabel: "Online degree recognition checklist",
      filterCourses: (c) => c.modes.includes("Online") || c.modes.includes("Hybrid"),
    },
    {
      id: "upskill",
      label: "Upskill with short certifications",
      description: "6- to 12-month programmes in analytics, project management, cloud, or UX.",
      coursesHref: "/courses?discipline=professional-programmes",
      guideHref: "/resources/career-switch-without-starting-over",
      guideLabel: "Switching careers without starting over",
      filterCourses: (c) => c.level === "Certificate" || (c.level === "Diploma" && c.months <= 12),
    },
  ],
};

export function getFinderMatches(stage: FinderStage, goalId: string, limit = 3): Course[] {
  const goal = FINDER_GOALS[stage].find((g) => g.id === goalId);
  if (!goal) return [];
  return courses.filter(goal.filterCourses).slice(0, limit);
}
