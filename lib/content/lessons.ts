import type { Lesson } from "./schemas";

export function publishedLessons(lessons: Lesson[]): Lesson[] {
  return lessons.filter((lesson) => lesson.status === "published").toSorted((a, b) => a.order - b.order);
}

export function lessonNavigation(lessons: Lesson[], currentId: string) {
  const published = publishedLessons(lessons);
  const index = published.findIndex((lesson) => lesson.id === currentId);
  return { previous: index > 0 ? published[index - 1] : undefined, next: index >= 0 ? published[index + 1] : undefined };
}
