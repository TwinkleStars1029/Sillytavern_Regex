import assert from "node:assert/strict";
import test from "node:test";
import { sillyTavernCaptureProfile, sillyTavernInterfacePanels, sillyTavernTestModeScreenshot } from "../../content/sillytavern/interface-guide.ts";
import { parsePlaygroundTestBlock, parseRegexRuleBlock } from "../../lib/content/regex-rule.ts";
import { isSetupScreenshotBlock, parseSetupScreenshotBlock } from "../../lib/content/setup-screenshot.ts";

test("parses a complete regex rule block", () => {
  assert.deepEqual(parseRegexRuleBlock(JSON.stringify({
    title: "Story 正文卡",
    input: "<story>佐助沒有回頭。</story>",
    find: "<story>(.*)</story>",
    replace: '<div class="story-card">$1</div>',
    outputHtml: '<div class="story-card">佐助沒有回頭。</div>',
  })), {
    title: "Story 正文卡",
    input: "<story>佐助沒有回頭。</story>",
    find: "<story>(.*)</story>",
    replace: '<div class="story-card">$1</div>',
    outputHtml: '<div class="story-card">佐助沒有回頭。</div>',
  });
});

test("allows an intentionally empty replacement", () => {
  assert.equal(parseRegexRuleBlock('{"input":"thinking","find":"thinking","replace":"","outputHtml":"保留正文"}')?.replace, "");
});

test("rejects malformed or incomplete blocks", () => {
  assert.equal(parseRegexRuleBlock("not json"), null);
  assert.equal(parseRegexRuleBlock('{"input":"x","find":"x","replace":"y"}'), null);
  assert.equal(parseRegexRuleBlock('{"input":"x","find":"","replace":"y","outputHtml":"z"}'), null);
  assert.equal(parseRegexRuleBlock('{"find":"x","replace":"y","outputHtml":"z"}'), null);
});

test("parses a Playground test block", () => {
  assert.deepEqual(parsePlaygroundTestBlock(JSON.stringify({
    pattern: "<story>(.*)</story>",
    input: "<story>佐助回頭。</story>",
    replace: '<div class="story-card">$1</div>',
    expectedCapture: "第 1 組：佐助回頭。",
  })), {
    pattern: "<story>(.*)</story>",
    input: "<story>佐助回頭。</story>",
    replace: '<div class="story-card">$1</div>',
    flags: undefined,
    expectedCapture: "第 1 組：佐助回頭。",
  });
  assert.equal(parsePlaygroundTestBlock('{"pattern":"x","input":""}'), null);
});

test("parses a local SillyTavern WebP screenshot block", () => {
  const source = JSON.stringify({
    src: "/images/sillytavern/04-test-mode.webp",
    alt: "Test Mode 的 Input 與 Output",
    caption: "圖 4：先比較測試輸入與輸出。",
    width: 1440,
    height: 900,
    ignored: "not returned",
  });
  assert.deepEqual(parseSetupScreenshotBlock(source), {
    src: "/images/sillytavern/04-test-mode.webp",
    alt: "Test Mode 的 Input 與 Output",
    caption: "圖 4：先比較測試輸入與輸出。",
    width: 1440,
    height: 900,
  });
});

test("rejects unsafe or incomplete screenshot blocks", () => {
  const base = { alt: "介面", caption: "圖說", width: 100, height: 100 };
  for (const value of [
    "not json",
    JSON.stringify({ ...base, src: "https://example.com/image.webp" }),
    JSON.stringify({ ...base, src: "/images/sillytavern/../secret.webp" }),
    JSON.stringify({ ...base, src: "/images/sillytavern/image.png" }),
    JSON.stringify({ ...base, src: "/images/sillytavern/image.webp", alt: "" }),
    JSON.stringify({ ...base, src: "/images/sillytavern/image.webp", width: 0 }),
    JSON.stringify({ ...base, src: "/images/sillytavern/image.webp", height: 1.5 }),
  ]) assert.equal(parseSetupScreenshotBlock(value), null, value);
});

test("keeps the three-panel SillyTavern interface manifest complete", () => {
  assert.equal(sillyTavernCaptureProfile.version, "1.18.0");
  assert.deepEqual(sillyTavernInterfacePanels.map((panel) => panel.number), ["01", "02", "03"]);
  assert.deepEqual(sillyTavernInterfacePanels.map((panel) => panel.callouts.length), [2, 8, 8]);
  assert.equal(new Set(sillyTavernInterfacePanels.map((panel) => panel.id)).size, 3);
  assert.equal(new Set(sillyTavernInterfacePanels.map((panel) => panel.screenshot.src)).size, 3);
  for (const panel of sillyTavernInterfacePanels) {
    assert.ok(panel.title.trim(), panel.id);
    assert.ok(panel.outcome.trim(), panel.id);
    assert.equal(isSetupScreenshotBlock(panel.screenshot), true, panel.id);
    for (const callout of panel.callouts) {
      assert.ok(callout.label.trim(), `${panel.id}: callout needs a label`);
      assert.match(callout.label, /^[\u3400-\u9fff].*\([A-Za-z][^)]*\)/u, `${panel.id}: callout label must use Chinese(English) order`);
      assert.ok(callout.description.trim().length >= 30, `${panel.id}: callout needs a plain-language description`);
    }
  }
  assert.equal(isSetupScreenshotBlock(sillyTavernTestModeScreenshot), true);
  assert.equal(sillyTavernTestModeScreenshot.src, "/images/sillytavern/04-test-mode.webp");
});
