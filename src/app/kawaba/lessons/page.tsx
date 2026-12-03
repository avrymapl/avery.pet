import Link from "next/link";
import { Article } from "@/components/Article";
import { lessons, lessonHref } from "@/lib/kawaba/lessons";

export const metadata = {
  title: "lessons",
};

export default function KawabaLessons() {
  return (
    <Article>
      <h1>lessons</h1>
      <p>
        course overview coming soon
      </p>
      <h2>contents</h2>
      {lessons.length > 0 ? (
        <ol className="lesson-list">
          {lessons.map((lesson, i) => (
            <li key={lesson.slug}>
              <span className="lesson-number">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <Link className="lesson-title" href={lessonHref(lesson)}>
                  {lesson.title}
                </Link>
                <p className="lesson-summary">{lesson.summary}</p>
              </div>
            </li>
          ))}
        </ol>
      ) : (
        <p className="lesson-empty">the first lessons are on their way!</p>
      )}
    </Article>
  );
}
