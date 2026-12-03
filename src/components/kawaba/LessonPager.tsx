import Link from "next/link";
import { lessons, lessonHref } from "@/lib/kawaba/lessons";

// The links at the foot of a lesson: back to the contents, and on to the next
// lesson once it exists.
export function LessonPager({ slug }: { slug: string }) {
  const index = lessons.findIndex((lesson) => lesson.slug === slug);
  const next = index >= 0 ? lessons[index + 1] : undefined;

  return (
    <nav className="lesson-pager" aria-label="lessons">
      <Link href="/kawaba/lessons">← all lessons</Link>
      {next && (
        <Link href={lessonHref(next)}>
          lesson {index + 2}: {next.title} →
        </Link>
      )}
    </nav>
  );
}
