import assert from "node:assert/strict";
import test from "node:test";
import { aiPromptItems, extractPromptPlaceholders } from "../../content/ai-prompts/index.ts";

test("AI prompt catalog defines the four first-release prompts with unique ids and titles", () => {
  assert.equal(aiPromptItems.length, 4);
  assert.deepEqual(
    aiPromptItems.map((item) => item.id),
    ["learn", "debug", "generate", "extend"],
  );

  const ids = new Set<string>();
  const titles = new Set<string>();

  for (const item of aiPromptItems) {
    assert.equal(ids.has(item.id), false);
    assert.equal(titles.has(item.title), false);
    ids.add(item.id);
    titles.add(item.title);
    assert.match(item.prompt, /[\u4e00-\u9fff]/);
    assert.ok(item.prompt.trim().length > 0);
  }
});

test("prompt placeholders match both directions", () => {
  for (const item of aiPromptItems) {
    const extracted = extractPromptPlaceholders(item.prompt);
    assert.deepEqual(extracted, item.placeholders, item.id);
    for (const placeholder of item.placeholders) {
      assert.match(item.prompt, new RegExp(escapeRegExp(placeholder)), `${item.id} missing ${placeholder}`);
    }
  }
});

test("source-reading prompts require explicit access confirmation and no guessing", () => {
  for (const item of aiPromptItems.filter((entry) => entry.id === "learn" || entry.id === "extend")) {
    assert.match(item.prompt, /是否成功讀取內容/);
    assert.match(item.prompt, /無法存取連結/);
    assert.match(item.prompt, /不要猜測頁面內容|不要假裝已讀取/);
  }
});

test("regex prompts require Find, Flags, Replace and at least five tests", () => {
  for (const item of aiPromptItems.filter((entry) => entry.id === "debug" || entry.id === "generate")) {
    assert.match(item.prompt, /Find Regex/);
    assert.match(item.prompt, /Flags/);
    assert.match(item.prompt, /Replace With/);
    assert.match(item.prompt, /至少 5 組/);
    assert.match(item.prompt, /測試/);
  }
});

test("related links stay on-site and point to known learning surfaces", () => {
  for (const item of aiPromptItems) {
    assert.ok(item.relatedLinks.length >= 2, item.id);
    for (const link of item.relatedLinks) {
      assert.match(link.href, /^\//);
      assert.doesNotMatch(link.href, /^\/\//);
      assert.ok(link.label.length > 0);
    }
  }
});

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
