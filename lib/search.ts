import { disciplines } from "./data/categories";
import { articles, type Article } from "./data/content";
import { courses, type Course } from "./data/courses";
import { universities, type University } from "./data/universities";

export interface SearchResults {
  courses: Course[];
  universities: University[];
  articles: Article[];
}

export function searchSite(rawQuery: string, limit = 5): SearchResults {
  const q = rawQuery.trim().toLowerCase();
  if (!q) {
    return {
      courses: courses.filter((c) => c.featured).slice(0, limit),
      universities: universities.slice(0, Math.min(3, limit)),
      articles: articles.slice(0, Math.min(3, limit)),
    };
  }

  const terms = q.split(/\s+/).filter(Boolean);
  const matchesAll = (haystack: string) => terms.every((t) => haystack.includes(t));

  const matchedCourses = courses
    .filter((c) => {
      const discName = disciplines.find((d) => d.slug === c.discipline)?.name ?? "";
      const hay = `${c.title} ${c.level} ${discName} ${c.modes.join(" ")} ${c.overview} ${(c.specialisations ?? []).join(" ")} ${(c.entranceExams ?? []).join(" ")}`.toLowerCase();
      return matchesAll(hay);
    })
    .slice(0, limit);

  const matchedUniversities = universities
    .filter((u) => {
      const hay = `${u.name} ${u.city} ${u.state} ${u.country} ${u.type} ${u.modes.join(" ")} ${u.overview}`.toLowerCase();
      return matchesAll(hay);
    })
    .slice(0, limit);

  const matchedArticles = articles
    .filter((a) => {
      const hay = `${a.title} ${a.category} ${a.summary}`.toLowerCase();
      return matchesAll(hay);
    })
    .slice(0, limit);

  return {
    courses: matchedCourses,
    universities: matchedUniversities,
    articles: matchedArticles,
  };
}
