import type { GradeReport } from "./types";

export function presentGradeReport(report: GradeReport) {
  const requirementPassed = report.requirementResults.filter((item) => item.passed).length;
  const scenarioPassed = report.scenarioResults.filter((item) => item.passed).length;
  return {
    headline: report.passed ? "通過！" : report.timedOut ? "執行逾時" : "還差一點！",
    requirementSummary: report.requirementResults.length ? `寫法要求 ${requirementPassed}/${report.requirementResults.length}` : undefined,
    scenarioSummary: report.scenarioResults.length ? `執行結果 ${scenarioPassed}/${report.scenarioResults.length}` : undefined,
    requirementResults: report.requirementResults,
    scenarioResults: report.scenarioResults,
    blockingErrors: report.blockingErrors,
  };
}
