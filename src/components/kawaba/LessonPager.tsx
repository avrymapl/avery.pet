import Link from "next/link";
import { lessons, lessonHref } from "@/lib/kawaba/lessons";

// The links at the foot of a lesson: back a lesson, the contents, and on to
// the next lesson once it exists.
export function LessonPager({ slug }: { slug: string }) {
  const index = lessons.findIndex((lesson) => lesson.slug === slug);
  const previous = index > 0 ? lessons[index - 1] : undefined;
  const next = index >= 0 ? lessons[index + 1] : undefined;

  return (
    <nav className="lesson-pager" aria-label="lessons">
      <span className="lesson-pager__previous">
        {previous && (
          <Link href={lessonHref(previous)}>
            ← lesson {index}: {previous.title}
          </Link>
        )}
      </span>
      <Link className="lesson-pager__home" href="/kawaba/lessons">
        all lessons
      </Link>
      <span className="lesson-pager__next">
        {next && (
          <Link href={lessonHref(next)}>
            lesson {index + 2}: {next.title} →
          </Link>
        )}
      </span>
    </nav>
  );
}
