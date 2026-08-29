import assert from "node:assert/strict";
import test from "node:test";
import { footerNavigationGroups, headerNavigationItems, mobileNavigationGroups } from "../../lib/navigation.ts";

test("shared navigation keeps each surface in the agreed order", () => {
  assert.deepEqual(headerNavigationItems.map((item) => item.label), [
    "課程", "練習", "速查", "案例", "字典", "酒館設定", "Playground", "本站導覽",
  ]);
  assert.deepEqual(footerNavigationGroups.map((group) => [group.label, ...group.items.map((item) => item.label)]), [
    ["學習支援", "AI 協助", "學習進度", "推薦網站"],
    ["本站資訊", "關於本站", "版本更新"],
  ]);
  assert.deepEqual(mobileNavigationGroups.map((group) => [group.label, ...group.items.map((item) => item.label)]), [
    ["開始學習", "課程", "練習", "AI 協助", "學習進度"],
    ["查詢與工具", "速查", "案例", "字典", "Playground", "推薦網站"],
    ["酒館設定", "酒館設定"],
    ["本站資訊", "本站導覽", "關於本站", "版本更新"],
  ]);
});
