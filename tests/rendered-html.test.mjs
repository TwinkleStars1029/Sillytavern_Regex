import assert from "node:assert/strict";
import test from "node:test";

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
  for (const [route, marker] of [["/learn", "課程總覽"], ["/learn/introduction", "文字小幫手"], ["/progress", "學習進度"], ["/about", "非官方聲明"], ["/practice", "練習中心"]]) {
    const response = await render(route); const html = await response.text(); assert.equal(response.status, 200, route); assert.match(html, new RegExp(marker), route);
  }
});
