import assert from "node:assert/strict";
import test from "node:test";
import { lessonNavigation, publishedLessons } from "../../lib/content/lessons.ts";
import type { Lesson } from "../../lib/content/schemas.ts";

const makeLesson = (order: number, status: Lesson["status"] = "published"): Lesson => ({ id: `lesson-${order}`, order, slug: `lesson-${order}`, title: `Lesson ${order}`, description: "Description", stage: "beginner", objectives: [], prerequisites: [], sourceFile: "source.md", status, updatedAt: "2026-07-14" });

test("sorts published lessons and excludes drafts", () => {
  assert.deepEqual(publishedLessons([makeLesson(3), makeLesson(1), makeLesson(2, "draft")]).map((lesson) => lesson.order), [1, 3]);
});

test("calculates previous and next lesson boundaries", () => {
  const lessons = [makeLesson(2), makeLesson(1), makeLesson(3)];
  assert.equal(lessonNavigation(lessons, "lesson-1").previous, undefined);
  assert.equal(lessonNavigation(lessons, "lesson-1").next?.id, "lesson-2");
  assert.equal(lessonNavigation(lessons, "lesson-2").previous?.id, "lesson-1");
  assert.equal(lessonNavigation(lessons, "lesson-3").next, undefined);
});
