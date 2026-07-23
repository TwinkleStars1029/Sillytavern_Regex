import assert from "node:assert/strict";
import test from "node:test";
import { stripStaticExerciseSection } from "../../lib/content/strip-static-exercises.ts";

test("removes a static exercise section but preserves a same-level recap", () => {
  const markdown = [
    "# 正文",
    "保留這段。",
    "# 九、練習：先判斷，再動手",
    "題目與參考答案不應顯示。",
    "# 十、本課回顧",
    "回顧與下一課預告應保留。",
  ].join("\n");

  assert.equal(
    stripStaticExerciseSection(markdown),
    ["# 正文", "保留這段。", "# 十、本課回顧", "回顧與下一課預告應保留。"].join("\n"),
  );
});

test("uses heading hierarchy to keep a following parent section", () => {
  const markdown = [
    "# 主題",
    "## 練習題",
    "### 題目細節",
    "答案。",
    "# 下一課預告",
    "下一段。",
  ].join("\n");

  assert.equal(stripStaticExerciseSection(markdown), ["# 主題", "# 下一課預告", "下一段。"].join("\n"));
});

test("removes through the end when no later peer section exists", () => {
  const markdown = "# 正文\n內容\n## 練習\n答案";
  assert.equal(stripStaticExerciseSection(markdown), "# 正文\n內容\n");
});

test("leaves lessons without a static exercise heading unchanged", () => {
  const markdown = "# 正文\n這裡只是提到練習，不是練習章節。";
  assert.equal(stripStaticExerciseSection(markdown), markdown);
});
