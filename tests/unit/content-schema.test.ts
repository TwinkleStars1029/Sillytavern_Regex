import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { contentSchemas, validateLesson } from "../../lib/content/schemas.ts";

test("declares all five content schemas", () => {
  assert.deepEqual(Object.keys(contentSchemas), ["lesson", "exercise", "example", "cheatsheet", "glossary"]);
});

test("accepts all 15 lesson metadata records", async () => {
  const lessons = JSON.parse(await readFile(new URL("../../content/lessons/index.json", import.meta.url), "utf8")) as unknown[];
  assert.equal(lessons.length, 15);
  for (const lesson of lessons) assert.deepEqual(validateLesson(lesson), []);
});

test("rejects malformed lesson metadata", () => {
  assert.ok(validateLesson({ id: "", order: 0, slug: "Not Valid" }).length >= 5);
});
