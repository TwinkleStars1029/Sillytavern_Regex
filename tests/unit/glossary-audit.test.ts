import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { glossaryItems } from "../../content/glossary/index.ts";
import lessons from "../../content/lessons/index.json" with { type: "json" };
import {
  filterAuditLessons,
  filterGlossaryItems,
  scanLessonGlossaryCandidates,
  type GlossaryAuditLesson,
} from "../../lib/content/glossary-audit.ts";
import { normalizeGlossaryName } from "../../lib/content/glossary-lookup.ts";

const lesson: GlossaryAuditLesson = {
  id: "lesson-09",
  order: 9,
  slug: "lookaround",
  title: "Lookahead",
  sourceFile: "content/course/ch9.md",
};

test("finds glossary terms and aliases with source context and risk", () => {
  const markdown = ["# Heading", "Pattern 可以搭配前瞻。角色模式不一定是 Regex 概念。"].join("\n");
  const candidates = scanLessonGlossaryCandidates(lesson, markdown, glossaryItems);
  assert.deepEqual(candidates.map((item) => [item.glossaryId, item.matchedText, item.risk, item.line]), [
    ["gl-pattern", "Pattern", "low", 2],
    ["gl-lookahead", "前瞻", "high", 2],
    ["gl-pattern", "模式", "high", 2],
  ]);
  assert.match(candidates[0].context, /Pattern 可以搭配前瞻/);
});

test("excludes headings, code, links, HTML attributes and existing markers", () => {
  const markdown = [
    "# Pattern 與 Lookahead",
    "`Pattern`",
    "```text",
    "Pattern Lookahead",
    "```",
    "[Pattern](https://example.com/Pattern)",
    '<span title="Pattern">ordinary text</span>',
    "%Pattern% 已經標記，這個 Pattern 尚未標記。",
  ].join("\n");
  const candidates = scanLessonGlossaryCandidates(lesson, markdown, glossaryItems);
  assert.equal(candidates.length, 1);
  assert.equal(candidates[0].matchedText, "Pattern");
  assert.equal(candidates[0].line, 8);
});

test("masks authored static exercises while preserving later source line numbers", () => {
  const markdown = [
    "# 正文",
    "Pattern 在這裡。",
    "# 練習：請作答",
    "Lookahead 不應被掃描。",
    "# 本課回顧",
    "Flags 仍應被掃描。",
  ].join("\n");
  const candidates = scanLessonGlossaryCandidates(lesson, markdown, glossaryItems);
  assert.deepEqual(candidates.map((item) => [item.glossaryId, item.line]), [["gl-pattern", 2], ["gl-flags", 6]]);
});

test("uses longest non-overlapping names and ASCII word boundaries", () => {
  const markdown = "Global script should use the longest glossary name. Patterns should stay unmatched.";
  const candidates = scanLessonGlossaryCandidates(lesson, markdown, glossaryItems);
  assert.deepEqual(candidates.map((item) => [item.glossaryId, item.matchedText]), [["gl-global", "Global script"]]);
});

test("supports lesson and glossary filters", () => {
  const lessons = [lesson, { ...lesson, id: "lesson-10", order: 10, slug: "flags" }];
  assert.deepEqual(filterAuditLessons(lessons, "9").map((item) => item.id), ["lesson-09"]);
  assert.deepEqual(filterAuditLessons(lessons, "flags").map((item) => item.id), ["lesson-10"]);
  assert.deepEqual(filterGlossaryItems(glossaryItems, "gl-lookahead").map((item) => item.id), ["gl-lookahead"]);
  assert.deepEqual(filterGlossaryItems(glossaryItems, "前瞻").map((item) => item.id), ["gl-lookahead"]);
});

test("every authored course marker resolves to a published glossary item", async () => {
  const publishedNames = new Map<string, string>();
  for (const item of glossaryItems.filter((entry) => entry.status === "published")) {
    for (const name of [item.term, ...item.aliases]) publishedNames.set(normalizeGlossaryName(name), item.id);
  }

  let markerCount = 0;
  const markedLessons = new Set<string>();
  for (const lessonMetadata of lessons) {
    const source = await readFile(lessonMetadata.sourceFile, "utf8");
    for (const marker of source.matchAll(/%([^%\r\n]+)%/g)) {
      markerCount++;
      markedLessons.add(lessonMetadata.id);
      assert.ok(publishedNames.has(normalizeGlossaryName(marker[1])), `${lessonMetadata.id}: unknown glossary marker %${marker[1]}%`);
    }
  }

  assert.equal(markerCount, 28);
  assert.equal(markedLessons.size, 14);
});
