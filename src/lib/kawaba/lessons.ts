// The Kawaba course, in order. Each lesson is a page at /kawaba/lessons/<slug>,
// and adding it here is what puts it on the lessons page.

export interface Lesson {
  /** The page lives at /kawaba/lessons/<slug>. */
  slug: string;
  title: string;
  /** One line shown under the title in the list. */
  summary: string;
}

export const lessons: Lesson[] = [];

export function lessonHref(lesson: Lesson): string {
  return `/kawaba/lessons/${lesson.slug}`;
}
