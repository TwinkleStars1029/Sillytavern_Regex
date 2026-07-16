import Link from "@/components/common/BaseLink";
import type { Lesson } from "@/lib/content/schemas";

export function LessonNavigation({ previous, next }: { previous?: Lesson; next?: Lesson }) {
  return <nav className="lesson-navigation" aria-label="課程前後導覽">{previous ? <Link rel="prev" href={`/learn/${previous.slug}`}><span>上一課</span>{previous.title}</Link> : <span />}{next ? <Link rel="next" href={`/learn/${next.slug}`}><span>下一課</span>{next.title}</Link> : <Link href="/progress"><span>已到最後一課</span>查看我的進度</Link>}</nav>;
}
