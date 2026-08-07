import assert from "node:assert/strict";
import test from "node:test";
import { readFile, readdir } from "node:fs/promises";

const workerUrl = new URL("../../dist/server/index.js", import.meta.url);
workerUrl.searchParams.set("e2e", `${process.pid}-${Date.now()}`);
const { default: worker } = await import(workerUrl.href);
const env = { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } };
const ctx = { waitUntil() {}, passThroughOnException() {} };
async function page(path) { const request = new Request(`http://localhost${path}`, { headers: { accept: "text/html" } }); const response = typeof worker === "function" ? await worker(request, {}) : await worker.fetch(request, env, ctx); return { response, html: await response.text() }; }

test("homepage CTA, overview and first-to-second navigation form a reading flow", async () => {
  const home = await page("/"); assert.match(home.html, /href="\/learn\/introduction"[^>]*>從前言開始/); assert.match(home.html, /href="\/learn\/regex-as-text-detector"/);
  const overview = await page("/learn"); assert.equal((overview.html.match(/class="lesson-number"/g) ?? []).length, 15); assert.match(overview.html, /href="\/learn\/introduction"/);
  const introduction = await page("/learn/introduction"); assert.equal(introduction.response.status, 200); assert.match(introduction.html, /Regex 在 SillyTavern 裡是做什麼的/); assert.match(introduction.html, /href="\/learn\/regex-as-text-detector"/);
  const first = await page("/learn/regex-as-text-detector"); assert.equal(first.response.status, 200); assert.match(first.html, /先把 Regex 當成一台文字偵測器/); assert.match(first.html, /本課回顧/); assert.doesNotMatch(first.html, /怎麼叫句點暫時不要執行指令/); assert.match(first.html, /href="\/learn\/special-characters-and-escaping"/);
  const second = await page("/learn/special-characters-and-escaping"); assert.match(second.html, /怎麼叫句點暫時不要執行指令/); assert.match(second.html, /本課回顧/); assert.doesNotMatch(second.html, /先把 Regex 當成一台文字偵測器/); assert.match(second.html, /標記為已完成/);
});

test("final lesson has no nonexistent next lesson and unknown paths render 404", async () => {
  const finalLesson = await page("/learn/complete-output-system"); assert.match(finalLesson.html, /已到最後一課/); assert.doesNotMatch(finalLesson.html, /第 16 課/);
  const missing = await page("/does-not-exist"); assert.equal(missing.response.status, 404); assert.match(missing.html, /這頁好像沒有匹配到/); assert.match(missing.html, /href="\/"/);
});

test("all 15 lesson routes render unique titles and safe learning components", async () => {
  const lessons = JSON.parse(await readFile(new URL("../../content/lessons/index.json", import.meta.url), "utf8"));
  const titles = new Set();
  for (const lesson of lessons) {
    const result = await page(`/learn/${lesson.slug}`);
    assert.equal(result.response.status, 200, lesson.slug);
    const htmlTitle = lesson.title.replaceAll("<", "&lt;").replaceAll(">", "&gt;");
    assert.match(result.html, new RegExp(htmlTitle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")), lesson.slug);
    assert.match(result.html, /aria-label="複製/, lesson.slug);
    assert.match(result.html, /class="lesson-navigation"/, lesson.slug);
    titles.add(result.html.match(/<title>(.*?)<\/title>/)?.[1]);
  }
  assert.equal(titles.size, 15);
});

test("Markdown preserves examples, details and TOC anchors", async () => {
  const flags = await page("/learn/flags-and-match-modes");
  assert.match(flags.html, /class="reference-answer"/); assert.match(flags.html, /參考答案與解說/); assert.match(flags.html, /href="#二第一個症狀單行成功多行完全抓不到"/);
  assert.match(flags.html, /&lt;story&gt;/); assert.match(flags.html, /\\s/);
  const quantifiers = await page("/learn/dot-star-plus");
  assert.match(quantifiers.html, /href="#實驗只改一個量詞觀察空內容"/); assert.match(quantifiers.html, /class="callout"/);
});

test("SEO metadata routes are available", async () => {
  const robots = await page("/robots.txt"); assert.equal(robots.response.status, 200); assert.match(robots.html, /User-Agent|user-agent/i);
  const sitemap = await page("/sitemap.xml"); assert.equal(sitemap.response.status, 200); assert.match(sitemap.html, /regex-as-text-detector/); assert.match(sitemap.html, /site-map/);
  const siteMapPage = await page("/site-map"); assert.equal(siteMapPage.response.status, 200); assert.match(siteMapPage.html, /本站導覽/); assert.match(siteMapPage.html, /78(?:<!-- -->)? 題/); assert.match(siteMapPage.html, /href="\/learn\/complete-output-system"/);
});

test("Playground renders safe controls without creating an HTML iframe by default", async () => {
  const playground = await page("/playground?pattern=%2F%E4%BD%90%E5%8A%A9%2Fg&replace=%7B%7Bmatch%7D%7D");
  assert.equal(playground.response.status, 200); assert.match(playground.html, /Regex Playground/); assert.match(playground.html, /id="regex-pattern"/); assert.match(playground.html, /value="\/佐助\/g"/); assert.match(playground.html, /aria-label="Flags 手動輸入"[^>]*value=""/); assert.match(playground.html, /執行 Regex/); assert.match(playground.html, /HTML 預覽預設關閉/); assert.doesNotMatch(playground.html, /<iframe/i);
  const assets = await readdir(new URL("../../dist/client/assets/", import.meta.url));
  assert.ok(assets.some((name) => /^regex\.worker-.*\.js$/.test(name)), "production build must emit an isolated Regex worker asset");
});

test("practice center, challenge and review routes render Phase 4 flows", async () => {
  const center = await page("/practice"); assert.equal(center.response.status, 200); assert.match(center.html, /練習中心/); assert.match(center.html, /隨機練習/); assert.match(center.html, /只顯示未完成/);
  const challenges = await page("/practice/challenges"); assert.equal(challenges.response.status, 200); assert.match(challenges.html, /三階段綜合挑戰/); assert.match(challenges.html, /可選總挑戰/); assert.match(challenges.html, /ordering-list/);
  const review = await page("/practice/review"); assert.equal(review.response.status, 200); assert.match(review.html, /錯題重練/); assert.match(review.html, /目前沒有錯題/);
});

test("library routes render filters, detail settings and safe Playground transfer controls", async () => {
  const cheats = await page("/cheatsheets?q=Lookahead&stage=intermediate"); assert.equal(cheats.response.status,200); assert.match(cheats.html,/Regex 模板速查/); assert.match(cheats.html,/載入 Playground/); assert.doesNotMatch(cheats.html,/[?&]input=/);
  const examples = await page("/examples?category=cards&difficulty=basic"); assert.equal(examples.response.status,200); assert.match(examples.html,/Regex 經典案例庫/); assert.match(examples.html,/功能/);
  const detail = await page("/examples/render-story-card"); assert.equal(detail.response.status,200); assert.match(detail.html,/Affects/); assert.match(detail.html,/Ephemerality/); assert.match(detail.html,/常見失敗格式/);
  const pipeline = await page("/examples/complete-output-pipeline"); assert.equal(pipeline.response.status,200); assert.equal((pipeline.html.match(/class="pipeline-step"/g)??[]).length,4); assert.match(pipeline.html,/4(?:<!-- -->)? 步執行後/);
  const glossary = await page("/glossary"); assert.equal(glossary.response.status,200); assert.match(glossary.html,/捕捉組/); assert.match(glossary.html,/Lookahead/); assert.match(glossary.html,/依分類瀏覽/); assert.match(glossary.html,/data-glossary-category="regex"/); assert.match(glossary.html,/Regex 語法與觀念/);
  const setup = await page("/sillytavern"); assert.equal(setup.response.status,200); assert.match(setup.html,/2026-07-16/); assert.match(setup.html,/完整附錄/); assert.match(setup.html,/AI Response/); assert.match(setup.html,/Test Mode/); assert.match(setup.html,/規則沒作用時的檢查清單/); assert.match(setup.html,/docs\.sillytavern\.app\/extensions\/regex/);
  const workflow = await page("/learn/sillytavern-regex-workflow"); assert.match(workflow.html,/href="\/sillytavern"/); assert.doesNotMatch(workflow.html,/href="\/about#sillytavern"/);
});
