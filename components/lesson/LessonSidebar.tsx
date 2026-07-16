import Link from "@/components/common/BaseLink";
import type { Lesson } from "@/lib/content/schemas";

export function LessonSidebar({ lessons, currentId }: { lessons: Lesson[]; currentId: string }) {
  return <nav className="lesson-sidebar" aria-label="全部課程"><strong>前言＋15 堂課</strong><ol><li><Link href="/learn/introduction"><span>00</span>課程前言</Link></li>{lessons.map((lesson) => <li key={lesson.id}><Link aria-current={lesson.id === currentId ? "page" : undefined} href={`/learn/${lesson.slug}`}><span>{String(lesson.order).padStart(2, "0")}</span>{lesson.title}</Link></li>)}</ol></nav>;
}
