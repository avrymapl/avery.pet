// The Kawaba course, in order. Each lesson is a page at /kawaba/lessons/<slug>,
// and adding it here is what puts it on the lessons page.

export interface Lesson {
  /** The page lives at /kawaba/lessons/<slug>. */
  slug: string;
  title: string;
  /** One line shown under the title in the list. */
  summary: string;
}

export const lessons: Lesson[] = [
  {
    slug: "sounds",
    title: "sounds and spelling",
    summary: "the seventeen letters, how syllables are built, where the stress falls, and your first word",
  },
  {
    slug: "roots-and-prefixes",
    title: "roots and prefixes",
    summary: "why roots aren't words, the noun and verb prefixes, the pronouns, and your first sentences",
  },
  {
    slug: "compounds",
    title: "words from parts",
    summary: "building words head first, how each new root narrows the meaning, and why there's often more than one right answer",
  },
  {
    slug: "describing",
    title: "describing things",
    summary: "the qualifier prefix, the copula, possessives like \u201cmy\u201d and \u201cyour\u201d, and names",
  },
];

export function lessonHref(lesson: Lesson): string {
  return `/kawaba/lessons/${lesson.slug}`;
}
