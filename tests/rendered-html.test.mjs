import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "node:fs/promises";

async function render(pathname = "/", redirects = 0) {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${Math.random()}`);
  const { default: worker } = await import(workerUrl.href);
  const request = new Request(`http://localhost${pathname}`, { headers: { accept: "text/html" } });
  const response = await (typeof worker === "function"
    ? worker(request, {})
    : worker.fetch(request, { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } }, { waitUntil() {}, passThroughOnException() {} }));
  if ([301, 302, 307, 308].includes(response.status) && redirects < 3) {
    const location = response.headers.get("location");
    if (location) return render(new URL(location, request.url).pathname, redirects + 1);
  }
  return response;
}

test("server-renders the formal homepage without starter markers", async () => {
  const response = await render(); const html = await response.text();
  assert.equal(response.status, 200); assert.match(html, /lang="zh-Hant"/); assert.match(html, /看懂符號/); assert.match(html, /從前言開始/); assert.match(html, /直接進入第 1 課/); assert.match(html, /href="(?:\/Sillytavern_Regex)?\/playground"[^>]*>開啟自由 Playground/); assert.doesNotMatch(html, /codex-preview|react-loading-skeleton/i);
});

test("server-renders course overview and supporting routes", async () => {
  for (const [route, marker] of [["/learn", "課程總覽"], ["/learn/introduction", "Regex 在 SillyTavern 裡是做什麼的"], ["/progress", "學習進度"], ["/site-map", "完整內容地圖"], ["/about", "非官方聲明"], ["/practice", "練習中心"]]) {
    const response = await render(route); const html = await response.text(); assert.equal(response.status, 200, route); assert.match(html, new RegExp(marker), route);
  }
});

test("glossary renders explicit Chinese and English term columns", async () => {
  const response = await render("/glossary");
  const html = await response.text();
  assert.equal(response.status, 200);
  assert.match(html, /class="glossary-term-heading"/);
  assert.match(html, /中文<\/small><strong>正規表示式<\/strong>/);
  assert.match(html, /English<\/small><strong>Regex<\/strong>/);
  assert.match(html, /其他名稱：/);
  assert.match(html, /依分類瀏覽/);
  assert.match(html, /aria-pressed="true">全部/);
  for (const label of ["Regex 語法與觀念", "程式與資料概念", "SillyTavern 功能與設定"]) assert.match(html, new RegExp(label));
  assert.match(html, /id="gl-regex" data-glossary-category="regex"/);
  assert.match(html, /class="glossary-category-badge">Regex 語法與觀念/);
  assert.match(html, /找到 <!-- -->37<!-- --> 個術語|找到 37 個術語/);
});

test("course overview renders exercise counts from the exercise catalog", async () => {
  const response = await render("/learn");
  const html = await response.text();
  assert.equal(response.status, 200);
  assert.match(html, /把四種資料組成一套輸出協議[\s\S]*?4 個練習段落/);
});

test("course overview places a checkpoint after every stage", async () => {
  const response = await render("/learn");
  const html = await response.text();
  assert.equal(response.status, 200);
  assert.equal(html.match(/class="lesson-number"/g)?.length, 15);
  for (const anchor of ["beginner", "intermediate", "applied", "final"])
    assert.match(html, new RegExp(`href="(?:/Sillytavern_Regex)?/practice/challenges#${anchor}"`));
  assert.equal(html.match(/Checkpoint · 階段驗收/g)?.length, 3);

  const progressResponse = await render("/progress");
  const progressHtml = await progressResponse.text();
  assert.equal(progressResponse.status, 200);
  assert.doesNotMatch(progressHtml, /Checkpoint · 階段驗收/);
});

test("applied lessons preserve recaps without rendering authored static exercises", async () => {
  const response = await render("/learn/hide-thinking-blocks");
  const html = await response.text();
  assert.equal(response.status, 200);
  assert.match(html, /八、本課回顧/);
  assert.doesNotMatch(html, /練習：先判斷，再動手/);
});

test("lesson renders the finalized Find, Replace and Output rule card", async () => {
  const response = await render("/learn/capture-groups-and-replacement");
  const html = await response.text();
  assert.equal(response.status, 200);
  assert.match(html, /class="regex-rule-card"/);
  assert.match(html, /Find Regex/);
  assert.match(html, /Replace With/);
  assert.match(html, /Output HTML/);
  assert.match(html, /Output View/);
  assert.match(html, /class="regex-rule-card playground-test-card"/);
  assert.match(html, /Input[\s\S]*Find Regex[\s\S]*Replace With[\s\S]*Expected Capture/);
  assert.match(html, /帶入 Playground/);
});

test("all lessons server-render authored glossary markers as safe dictionary links", async () => {
  const lessons = [
      ["regex-as-text-detector", 7], ["special-characters-and-escaping", 2], ["dot-star-plus", 5],
      ["capture-groups-and-replacement", 2], ["sillytavern-regex-workflow", 10], ["greedy-and-lazy", 4],
      ["groups-alternation-optionals", 3], ["multiline-and-whitespace", 4], ["lookaround", 4],
      ["flags-and-match-modes", 3], ["hide-thinking-blocks", 5], ["render-story-card", 6],
      ["render-json-patch", 3], ["interactive-buttons", 4], ["complete-output-system", 5],
  ];
  let total = 0;
  let firstLessonHtml = "";
  for (const [slug, expected] of lessons) {
    const response = await render(`/learn/${slug}`);
    const html = await response.text();
    assert.equal(response.status, 200, slug);
    const count = html.match(/class="glossary-term"/g)?.length ?? 0;
    assert.equal(count, expected, slug);
    if (slug === "regex-as-text-detector") firstLessonHtml = html;
    total += count;
  }
    assert.equal(total, 67);
  assert.match(firstLessonHtml, /class="glossary-interaction"/);

  const response = await render("/learn/regex-as-text-detector");
  const html = await response.text();
  assert.match(html, /data-glossary-id="gl-pattern"/);
  assert.match(html, /href="(?:\/Sillytavern_Regex)?\/glossary#gl-pattern"[^>]*>Pattern<\/a>/);
  assert.doesNotMatch(html, /%Pattern%/);
});

test("exercise explanations preserve the authored demo template", async () => {
  const component = await readFile(new URL("../components/exercise/ExerciseExplanation.tsx", import.meta.url), "utf8");
  const panel = await readFile(new URL("../components/exercise/ExercisePanel.tsx", import.meta.url), "utf8");
  const styles = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");
  for (const contract of ["explanation-section-number", "explanation-fields", "explanation-transform", "explanation-reason-list", "common-mistake"]) assert.match(component, new RegExp(contract), contract);
  assert.match(panel, /className="button primary"[^>]*>檢查答案/);
  for (const selector of [".reference-body", ".explanation-section-number", ".explanation-transform-card", ".explanation-reason-list", ".common-mistake"]) assert.match(styles, new RegExp(selector.replace(".", "\\.")), selector);
});
