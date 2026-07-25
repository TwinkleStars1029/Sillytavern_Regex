import assert from "node:assert/strict";
import test from "node:test";
import { parsePlaygroundTestBlock, parseRegexRuleBlock } from "../../lib/content/regex-rule.ts";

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
