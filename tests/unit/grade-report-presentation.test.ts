import assert from "node:assert/strict";
import test from "node:test";
import { presentGradeReport } from "../../lib/grading/present-grade-report.ts";
import type { GradeReport } from "../../lib/grading/types.ts";

const report = (overrides: Partial<GradeReport> = {}): GradeReport => ({ status: "failed", passed: false, timedOut: false, blockingErrors: [], requirementResults: [], scenarioResults: [], ...overrides });

test("omits an empty writing requirement section", () => {
  assert.equal(presentGradeReport(report()).requirementSummary, undefined);
});

test("summarizes named writing requirements and execution results", () => {
  const presented = presentGradeReport(report({
    requirementResults: [{ id: "g", label: "使用 g flag", type: "required-flag", value: "g", required: true, hint: "加入 g。", passed: true }],
    scenarioResults: [{ id: "multi", label: "同時出現多筆內容", hint: "檢查 g。", passed: false, reason: "只處理第一筆" }],
  }));
  assert.equal(presented.headline, "還差一點！");
  assert.equal(presented.requirementSummary, "寫法要求 1/1");
  assert.equal(presented.scenarioSummary, "執行結果 0/1");
});

test("uses the timeout headline", () => {
  assert.equal(presentGradeReport(report({ status: "timed-out", timedOut: true })).headline, "執行逾時");
});
