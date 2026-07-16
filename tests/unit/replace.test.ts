import assert from "node:assert/strict";
import test from "node:test";
import { applyReplacement, normalizeReplacement, replacementWarnings } from "../../lib/regex/replace.ts";

test("uses native JavaScript replacement groups and global semantics", () => {
  assert.equal(applyReplacement("A:1 B:2", /(\w):(\d)/g, "$2-$1"), "1-A 2-B");
  assert.equal(applyReplacement("佐助 佐助", /佐助/, "宇智波佐助"), "宇智波佐助 佐助");
  assert.equal(applyReplacement("佐助 佐助", /佐助/g, ""), " ");
});

test("maps SillyTavern match placeholder to the complete match", () => {
  assert.equal(normalizeReplacement("<b>{{match}}</b>"), "<b>$&</b>");
  assert.equal(applyReplacement("佐助", /佐助/, "[{{match}}]"), "[佐助]");
});

test("warns when replacement references a missing group", () => {
  assert.deepEqual(replacementWarnings("$1-$3", 2), ["Replace 引用了不存在的捕捉組：$3。"]);
});
