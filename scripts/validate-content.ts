import { access, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { validateLesson, type Lesson } from "../lib/content/schemas.ts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const lessonsPath = path.join(root, "content", "lessons", "index.json");
const lessons = JSON.parse(await readFile(lessonsPath, "utf8")) as unknown[];
const errors: string[] = [];

if (lessons.length !== 20) errors.push(`expected 20 lessons, received ${lessons.length}`);
for (const [index, lesson] of lessons.entries()) {
  for (const issue of validateLesson(lesson)) errors.push(`lesson[${index}].${issue.path}: ${issue.message}`);
}

const validLessons = lessons as Lesson[];
for (const field of ["id", "slug", "order"] as const) {
  const values = validLessons.map((lesson) => lesson[field]);
  if (new Set(values).size !== values.length) errors.push(`${field} values must be unique`);
}
if (validLessons.map((lesson) => lesson.order).sort((a, b) => a - b).join(",") !== Array.from({ length: 20 }, (_, i) => i + 1).join(","))
  errors.push("lesson order must be continuous from 1 through 20");

const lessonIds = new Set(validLessons.map((lesson) => lesson.id));
for (const lesson of validLessons) {
  for (const prerequisite of lesson.prerequisites) if (!lessonIds.has(prerequisite)) errors.push(`${lesson.id}: unknown prerequisite ${prerequisite}`);
  if (lesson.status === "published") {
    try { await access(path.join(root, lesson.sourceFile)); } catch { errors.push(`${lesson.id}: source file not found: ${lesson.sourceFile}`); }
  }
}
if (validLessons[0]?.sourceFile !== "content/course/ch1.md" || validLessons[1]?.sourceFile !== "content/course/ch2.md" || validLessons[0]?.slug === validLessons[1]?.slug)
  errors.push("lessons 1 and 2 must have separate metadata records and separate source files");

if (errors.length) {
  console.error(`Content validation failed:\n- ${errors.join("\n- ")}`);
  process.exitCode = 1;
} else {
  console.log(`Content validation passed: ${validLessons.length} lessons, unique IDs/slugs/orders, valid prerequisites and sources.`);
}
