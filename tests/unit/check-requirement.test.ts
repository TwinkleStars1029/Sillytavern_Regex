import assert from "node:assert/strict";
import test from "node:test";
import { checkRequirement } from "../../lib/grading/check-requirement.ts";
import type { ExerciseAnswer, WritingRequirement } from "../../lib/grading/types.ts";

const answer: ExerciseAnswer = { pattern: "<(story|content)>([\\s\\S]*?)</\\1>", flags: "gi", replacement: "<article>$2</article>", text: "", choiceId: "", ordering: [] };
const requirement = (value: Partial<WritingRequirement> & Pick<WritingRequirement, "type">): WritingRequirement => ({ id: "r", label: "要求", required: true, hint: "提示", ...value } as WritingRequirement);

test("checks flags without depending on their order", () => {
  assert.equal(checkRequirement(requirement({ type: "required-flag", value: "g" }), answer).passed, true);
  assert.equal(checkRequirement(requirement({ type: "forbidden-flag", value: "s" }), answer).passed, true);
});

test("checks capture groups and replacement tokens", () => {
  assert.equal(checkRequirement(requirement({ type: "required-capture-group", minimum: 2 }), answer).passed, true);
  assert.equal(checkRequirement(requirement({ type: "required-replacement-token", value: "$2" }), answer).passed, true);
});

test("recognizes supported lesson techniques", () => {
  assert.equal(checkRequirement(requirement({ type: "required-technique", value: "lazy-quantifier" }), answer).passed, true);
  assert.equal(checkRequirement(requirement({ type: "required-technique", value: "alternation" }), answer).passed, true);
  assert.equal(checkRequirement(requirement({ type: "required-technique", value: "backreference" }), answer).passed, true);
  assert.equal(checkRequirement(requirement({ type: "required-technique", value: "lookahead" }), answer).passed, false);
});

test("checks required explanation concepts with alternatives", () => {
  const textAnswer = { ...answer, text: "規則處理 AI 回覆，而且只改畫面顯示。" };
  assert.equal(checkRequirement(requirement({ type: "required-text-concepts", value: [["AI Response", "AI 回覆"], ["Alter Chat Display", "只改畫面"]] }), textAnswer).passed, true);
  assert.equal(checkRequirement(requirement({ type: "required-text-concepts", value: [["AI Response", "AI 回覆"], ["Ephemerality"]] }), textAnswer).passed, false);
  assert.equal(checkRequirement(requirement({ type: "required-text-concepts", value: [["Find"], ["Replace"]] }), { ...answer, text: "每條規則都會把輸入轉成卡片。" }).passed, true);
});
