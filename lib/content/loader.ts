import lessonsJson from "@/content/lessons/index.json";
import { rawLessonSources } from "./raw-lessons";
import type { Lesson } from "./schemas";
import { lessonNavigation, publishedLessons } from "./lessons";
import { stripStaticExerciseSection } from "./strip-static-exercises";

export interface TocItem { id: string; text: string; level: number; }
export interface LessonContent { lesson: Lesson; markdown: string; toc: TocItem[]; readingMinutes: number; exerciseCount: number; }

export function getLessons(): Lesson[] {
  return publishedLessons(lessonsJson as Lesson[]);
}

export function getAllLessons(): Lesson[] {
  return [...(lessonsJson as Lesson[])].toSorted((a, b) => a.order - b.order);
}

export function getLessonBySlug(slug: string): Lesson | undefined {
  return getLessons().find((lesson) => lesson.slug === slug);
}

export function getLessonNavigation(lesson: Lesson) {
  return lessonNavigation(lessonsJson as Lesson[], lesson.id);
}

function normalizeMarkdown(source: string, lesson: Lesson): string {
  let normalized = source.replace(/^# .*\r?\n/, "");
  // Lessons 1–15 use the interactive exercise catalog below the article. Omit
  // only the authored exercise section so its answers are not shown early;
  // preserve the recap and any later sections.
  if (lesson.order <= 15) normalized = stripStaticExerciseSection(normalized);
  // Original chapters use h1 for sections. The page title owns h1, so demote
  // every content heading while preserving the original hierarchy.
  normalized = normalized.replace(/^(#{1,5})(\s+)/gm, (_, hashes: string, space: string) => `${"#".repeat(hashes.length + 1)}${space}`);
  const routeByFile: Record<string, string> = Object.fromEntries(
    (lessonsJson as Lesson[]).map((item) => [item.sourceFile.split("/").at(-1) ?? item.sourceFile, `/learn/${item.slug}`]),
  );
  Object.assign(routeByFile, {
    "ch1-2.md": "/learn/regex-as-text-detector",
    "1~5課的練習題.md": "/learn",
    "6~10課的綜合練習.md": "/learn",
    "6~10課的模板速查表.md": "/learn",
    "11~15課的模板速查表.md": "/learn",
    "16~20課的世界書索引速查表.md": "/cheatsheets?stage=applied",
    "附錄-在SillyTavern掛上規則.md": "/sillytavern/regex",
    "附錄-在SillyTavern設定世界書.md": "/sillytavern/world-info",
  });
  normalized = normalized.replace(/\]\(6~10課的綜合練習\.md\)/g, "](/practice/challenges#intermediate)");
  normalized = normalized.replace(/\]\(([^)#]+\.md)(#[^)]+)?\)/g, (full, file: string, hash = "") => routeByFile[file] ? `](${routeByFile[file]}${hash})` : full);
  normalized = normalized.replace(/\]\(6~10課的綜合練習\.md\)/g, "](/practice/challenges#intermediate)");
  return normalized.trim();
}

export function slugifyHeading(value: string): string {
  return value
    .replace(/[`*_~<>$]/g, "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^\p{Letter}\p{Number}\-_]/gu, "") || "section";
}

export function extractToc(markdown: string): TocItem[] {
  const seen = new Map<string, number>();
  return [...markdown.matchAll(/^(#{2,4})\s+(.+)$/gm)].map((match) => {
    const base = slugifyHeading(match[2]);
    const count = seen.get(base) ?? 0;
    seen.set(base, count + 1);
    return { id: count ? `${base}-${count + 1}` : base, text: match[2].replace(/[`*_~]/g, ""), level: match[1].length };
  });
}

export function getLessonContent(lesson: Lesson): LessonContent {
  const source = rawLessonSources[lesson.sourceFile];
  if (!source) throw new Error(`Missing bundled lesson source: ${lesson.sourceFile}`);
  const markdown = normalizeMarkdown(source, lesson);
  const plainWords = markdown.replace(/```[\s\S]*?```/g, " ").split(/\s+/).filter(Boolean).length;
  return {
    lesson,
    markdown,
    toc: extractToc(markdown),
    readingMinutes: Math.max(3, Math.ceil(plainWords / 260)),
    exerciseCount: [...markdown.matchAll(/^#{2,4}\s+題目\s*\d*/gm)].length,
  };
}

export function getLessonSummaries() {
  return getLessons().map((lesson) => getLessonContent(lesson));
}
