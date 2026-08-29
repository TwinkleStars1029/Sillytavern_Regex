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
  assert.equal(response.status, 200); assert.match(html, /lang="zh-Hant"/); assert.match(html, /先別急著背 Regex/); assert.match(html, /從前言開始/); assert.match(html, /查看完整學習路線/); assert.match(html, /href="(?:\/Sillytavern_Regex)?\/playground"[^>]*>我想先試試 Regex/); assert.doesNotMatch(html, /codex-preview|react-loading-skeleton/i);
});

test("site navigation distributes primary and supporting destinations", async () => {
  const response = await render("/learn");
  const html = await response.text();
  const desktopNav = html.match(/<nav class="desktop-nav"[\s\S]*?<\/nav>/)?.[0] ?? "";
  const footer = html.match(/<footer class="site-footer">[\s\S]*?<\/footer>/)?.[0] ?? "";
  assert.equal(response.status, 200);
  assert.match(html, /class="mobile-menu-trigger"[^>]*aria-expanded="false"/);
  assert.equal(desktopNav.match(/<a /g)?.length, 8);
  assert.match(desktopNav, />課程<[\s\S]*>練習<[\s\S]*>速查<[\s\S]*>案例<[\s\S]*>字典<[\s\S]*>酒館設定<[\s\S]*>Playground<[\s\S]*>本站導覽</);
  assert.doesNotMatch(desktopNav, /AI 協助|學習進度|推薦網站|關於本站|版本更新/);
  assert.doesNotMatch(footer, /href="(?:\/Sillytavern_Regex)?\/learn"/);
  assert.equal(footer.match(/<a /g)?.length, 5);
  assert.match(footer, />AI 協助<[\s\S]*>學習進度<[\s\S]*>推薦網站<[\s\S]*>關於本站<[\s\S]*>版本更新</);
});

test("server-renders course overview and supporting routes", async () => {
  for (const [route, marker] of [["/learn", "課程總覽"], ["/learn/introduction", "Regex 在 SillyTavern 裡是做什麼的"], ["/progress", "學習進度"], ["/ai-assist", "四種常用 Prompt"], ["/resources", "資源索引"], ["/site-map", "完整內容地圖"], ["/changelog", "版本更新紀錄"], ["/about", "非官方聲明"], ["/practice", "練習中心"]]) {
    const response = await render(route); const html = await response.text(); assert.equal(response.status, 200, route); assert.match(html, new RegExp(marker), route);
  }
});

test("about page and changelog render the latest release path", async () => {
  const aboutResponse = await render("/about");
  const aboutHtml = await aboutResponse.text();
  assert.equal(aboutResponse.status, 200);
  assert.match(aboutHtml, /Latest release/);
  assert.match(aboutHtml, /v(?:<!-- -->)?1\.1\.0/);
  assert.match(aboutHtml, /href="(?:\/Sillytavern_Regex)?\/changelog#v1-1-0"/);

  const changelogResponse = await render("/changelog");
  const changelogHtml = await changelogResponse.text();
  assert.equal(changelogResponse.status, 200);
  assert.match(changelogHtml, /版本更新紀錄/);
  assert.match(changelogHtml, /id="v1-1-0"/);
  assert.match(changelogHtml, /id="v1-0-0"/);
  assert.match(changelogHtml, /世界書課程與設定指南/);
  assert.match(changelogHtml, /Regex Tavern 正式上線/);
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
  assert.match(html, /找到 <!-- -->58<!-- --> 個術語|找到 58 個術語/);
});

test("course overview renders exercise counts from the exercise catalog", async () => {
  const response = await render("/learn");
  const html = await response.text();
  assert.equal(response.status, 200);
  assert.match(html, /把 AI 回覆規則組成一套輸出協議[\s\S]*?4 個練習段落/);
});

test("course overview renders all four published stages", async () => {
  const response = await render("/learn");
  const html = await response.text();
  assert.equal(response.status, 200);
  assert.equal(html.match(/class="lesson-number"/g)?.length, 20);
  assert.match(html, /第四階段 · 用 Regex 觸發世界書知識/);
  assert.match(html, /再照順序完成第 11～20 課即可/);
  assert.match(html, /href="(?:\/Sillytavern_Regex)?\/learn\/world-info-regex-keys"/);
  for (const anchor of ["beginner", "intermediate", "applied", "final"])
    assert.match(html, new RegExp(`href="(?:/Sillytavern_Regex)?/practice/challenges#${anchor}"`));
  assert.equal(html.match(/Checkpoint · 階段驗收/g)?.length, 3);

  const progressResponse = await render("/progress");
  const progressHtml = await progressResponse.text();
  assert.equal(progressResponse.status, 200);
  assert.doesNotMatch(progressHtml, /Checkpoint · 階段驗收/);
});

test("site map and progress derive the complete World Info catalog totals", async () => {
  const siteMapResponse = await render("/site-map");
  const siteMapHtml = await siteMapResponse.text();
  assert.equal(siteMapResponse.status, 200);
  for (const marker of ["20(?:<!-- -->)? 課", "94(?:<!-- -->)? 題", "44(?:<!-- -->)? 個規則與指南", "17(?:<!-- -->)? 個可篩選案例", "58(?:<!-- -->)? 個常用術語", "世界書 · 建立索引"])
    assert.match(siteMapHtml, new RegExp(marker));
  assert.match(siteMapHtml, /href="(?:\/Sillytavern_Regex)?\/learn\/world-info-index-system"/);
  assert.match(siteMapHtml, /href="(?:\/Sillytavern_Regex)?\/ai-assist"[^>]*>AI 協助/);
  assert.match(siteMapHtml, /複製 Prompt，請自己的 AI 協助解說與除錯/);
  assert.match(siteMapHtml, /href="(?:\/Sillytavern_Regex)?\/resources"[^>]*>推薦網站/);

  const progressResponse = await render("/progress");
  const progressHtml = await progressResponse.text();
  assert.equal(progressResponse.status, 200);
  assert.match(progressHtml, /通過 (?:<!-- -->)?0(?:<!-- -->)?\/(?:<!-- -->)?94(?:<!-- -->)? 題/);
  assert.match(progressHtml, /20 課皆有站內互動練習/);
  assert.equal(progressHtml.match(/class="lesson-number"/g)?.length, 20);
});

test("recommended resources page preserves supplied copy and external-link semantics", async () => {
  const response = await render("/resources");
  const html = await response.text();
  assert.equal(response.status, 200);
  assert.match(html, /推薦網站｜Regex Tavern 互動教室/);
  assert.match(html, /class="site-footer-navigation"[\s\S]*href="(?:\/Sillytavern_Regex)?\/resources"[^>]*>推薦網站/);
  assert.equal(html.match(/class="resource-entry"/g)?.length, 10);
  assert.equal(html.match(/target="_blank" rel="noopener noreferrer"/g)?.length, 10);
  assert.match(html, /正規表達式資源/);
  assert.match(html, /SillyTavern／酒館資源/);
  assert.match(html, /regex101 是一款功能完整的線上正規表達式/);
  assert.match(html, /專門用來視覺化修改 Regex UI 的 CSS／HTML 編輯器/);
  assert.doesNotMatch(html, /目前公開連結受到飛書的平台存取限制/);
  assert.match(html, /cooperative-witness-d1f\.notion\.site\/SillyTavern-32642e22bd15806285fff98e8b4e5880/);
  assert.match(html, /class="resource-index"[\s\S]*Regex 測試、分析與除錯[\s\S]*手把手圖文操作教學[\s\S]*<\/nav>/);
  assert.equal(html.match(/class="resource-index-group /g)?.length, 2);
  assert.match(html, /resource-index-group-regex[\s\S]*>正規表達式資源/);
  assert.match(html, /resource-index-group-sillytavern[\s\S]*>SillyTavern／酒館資源/);
  assert.doesNotMatch(html, /<table class="resource-table"|resource-category-label/);
  assert.match(html, /class="resource-toc-column"[\s\S]*本頁章節/);
  assert.match(html, /class="mobile-toc"/);
  assert.doesNotMatch(html, /resource-card|resource-grid/);
  assert.doesNotMatch(html, /連結待補|href="#"/);
});

test("AI assist page server-renders all prompts and copy surfaces without relying on hydration", async () => {
  const response = await render("/ai-assist");
  const html = await response.text();
  assert.equal(response.status, 200);
  assert.match(html, /AI 協助學習｜Regex Tavern 互動教室/);
  assert.match(html, /class="site-footer-navigation"[\s\S]*href="(?:\/Sillytavern_Regex)?\/ai-assist"[^>]*>AI 協助/);
  assert.match(html, /把本站教材、你的 Regex 或錯誤案例交給自己常用的 AI/);
  assert.equal(html.match(/class="prompt-card"/g)?.length, 4);
  assert.equal(html.match(/class="button secondary prompt-copy-button"/g)?.length, 4);
  for (const marker of ["看懂一篇教材", "找出 Regex 為什麼沒作用", "把文字需求轉成 Regex", "規劃下一步延伸學習", "不要猜測頁面內容", "至少 5 組輸入、預期輸出的測試案例", "本站只提供可複製的 Prompt"]) {
    assert.match(html, new RegExp(marker));
  }
  assert.match(html, /role="status"/);
  assert.match(html, /href="(?:\/Sillytavern_Regex)?\/playground"[^>]*>Regex Playground/);
  assert.doesNotMatch(html, /<form/i);
});

test("applied lessons preserve recaps without rendering authored static exercises", async () => {
  const response = await render("/learn/hide-thinking-blocks");
  const html = await response.text();
  assert.equal(response.status, 200);
  assert.match(html, /九、本課回顧/);
  assert.match(html, /正規表示式擴充（Regex Extension）可以替我們整理什麼/);
  assert.match(html, /清理不該顯示的內容/);
  assert.doesNotMatch(html, /練習：先判斷，再動手/);
});

test("World Info lessons render their authored boundaries and final handoff", async () => {
  const firstResponse = await render("/learn/world-info-regex-keys");
  const firstHtml = await firstResponse.text();
  assert.equal(firstResponse.status, 200);
  assert.match(firstHtml, /世界書怎麼運作？認識一般關鍵字與正規關鍵字/);
  assert.match(firstHtml, /一般關鍵字和正規關鍵字的差別在/);
  assert.match(firstHtml, /class="sillytavern-interface-panel"/);
  assert.match(firstHtml, /05-world-info-overview\.webp/);
  assert.match(firstHtml, /06-world-info-entry-overview\.webp/);
  assert.match(firstHtml, /href="(?:\/Sillytavern_Regex)?\/sillytavern\/world-info(?:#[^"]+)?"/);
  assert.match(firstHtml, /href="(?:\/Sillytavern_Regex)?\/learn\/world-info-alias-indexes"/);

  const secondResponse = await render("/learn/world-info-alias-indexes");
  const secondHtml = await secondResponse.text();
  assert.equal(secondResponse.status, 200);
  assert.match(secondHtml, /建立第一個正規關鍵字與別名索引/);
  assert.match(secondHtml, /世界書沒有取代階段/);

  const finalResponse = await render("/learn/world-info-index-system");
  const finalHtml = await finalResponse.text();
  assert.equal(finalResponse.status, 200);
  assert.match(finalHtml, /世界書索引篇回顧/);
  assert.match(finalHtml, /有來源、有條件、有成本、有測試/);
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

test("SillyTavern screenshot components keep native accessible structure", async () => {
  const [markdown, screenshot, guide, worldInfoGuide, styles] = await Promise.all([
    readFile(new URL("../components/content/MarkdownLesson.tsx", import.meta.url), "utf8"),
    readFile(new URL("../components/content/SetupScreenshot.tsx", import.meta.url), "utf8"),
    readFile(new URL("../components/content/SillyTavernInterfaceGuide.tsx", import.meta.url), "utf8"),
    readFile(new URL("../components/content/SillyTavernWorldInfoGuide.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
  ]);
  assert.match(markdown, /sillytavern-ui-guide/);
  assert.match(markdown, /sillytavern-shot/);
  assert.match(markdown, /world-info-ui-guide/);
  assert.match(markdown, /world-info-ui-panel/);
  for (const contract of ["<figure", "<figcaption", 'loading="lazy"', 'decoding="async"', "withBasePath", "查看原尺寸"]) assert.match(screenshot, new RegExp(contract), contract);
  for (const contract of ["<section", "aria-labelledby", "<details", "<summary", "<ol", "index === 0", "下一步：跟著建立第一條規則"]) assert.match(guide, new RegExp(contract), contract);
  for (const contract of ["<section", "aria-labelledby", "<details", "<summary", "<ol", "index === 0", "下一步：跟著建立第一筆世界書條目"]) assert.match(worldInfoGuide, new RegExp(contract), contract);
  for (const contract of ["setup-screenshot-original:focus-visible", "sillytavern-interface-panel > summary:focus-visible", "sillytavern-interface-next", "min-height: 44px", "max-width: 640px"]) assert.match(styles, new RegExp(contract), contract);
});

test("all lessons server-render authored glossary markers as safe dictionary links", async () => {
  const lessons = [
      ["regex-as-text-detector", 7], ["special-characters-and-escaping", 2], ["dot-star-plus", 5],
      ["capture-groups-and-replacement", 2], ["sillytavern-regex-workflow", 10], ["greedy-and-lazy", 4],
      ["groups-alternation-optionals", 3], ["multiline-and-whitespace", 4], ["lookaround", 4],
      ["flags-and-match-modes", 3], ["hide-thinking-blocks", 12], ["render-story-card", 8],
      ["render-json-patch", 4], ["interactive-buttons", 9], ["complete-output-system", 5],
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
    assert.equal(total, 82);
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
