import lessons from "../../content/lessons/index.json" with { type: "json" };
import type { GlossaryAuditLesson } from "./glossary-audit.ts";

interface LessonRecord extends GlossaryAuditLesson {
  status: string;
}

export const glossaryAuditDocuments: GlossaryAuditLesson[] = [
  {
    id: "course-introduction",
    order: 0,
    slug: "introduction",
    title: "前言：Regex 在 SillyTavern 裡是做什麼的？",
    sourceFile: "content/course/前言：Regex簡介.md",
  },
  ...(lessons as LessonRecord[]).filter((lesson) => lesson.status === "published"),
  {
    id: "sillytavern-appendix",
    order: 16,
    slug: "sillytavern",
    title: "附錄：在 SillyTavern 裡掛上你的 Regex 規則",
    sourceFile: "content/course/附錄-在SillyTavern掛上規則.md",
  },
  {
    id: "world-info-appendix",
    order: 17,
    slug: "sillytavern-world-info",
    title: "附錄：在 SillyTavern 裡建立與設定世界書",
    sourceFile: "content/course/附錄-在SillyTavern設定世界書.md",
  },
];
