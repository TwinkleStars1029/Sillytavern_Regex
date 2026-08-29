import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { contentSchemas, validateLesson } from "../../lib/content/schemas.ts";

test("declares all five content schemas", () => {
  assert.deepEqual(Object.keys(contentSchemas), ["lesson", "exercise", "example", "cheatsheet", "glossary"]);
});

test("accepts all 20 published lesson metadata records", async () => {
  const lessons = JSON.parse(await readFile(new URL("../../content/lessons/index.json", import.meta.url), "utf8")) as Array<{ status: string }>;
  assert.equal(lessons.length, 20);
  assert.equal(lessons.filter((lesson) => lesson.status === "published").length, 20);
  for (const lesson of lessons) assert.deepEqual(validateLesson(lesson), []);
});

test("rejects malformed lesson metadata", () => {
  assert.ok(validateLesson({ id: "", order: 0, slug: "Not Valid" }).length >= 5);
});
