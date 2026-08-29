import assert from "node:assert/strict";
import test from "node:test";
import { resourceCategories, resourceItems } from "../../content/resources/index.ts";

const expectedResources = [
  ["regex101", "regex101", "Regex 測試、分析與除錯", "https://regex101.com/"],
  ["regex-ui-lab", "Regex UI Lab", "Regex 視覺化學習", "https://regex-ui-lab-plus.netlify.app/"],
  ["regex-in-15-minutes", "15 分鐘 Regex", "快速建立 Regex 基礎", "https://www.youtube.com/watch?v=n_6TayWu6do&t=41s"],
  ["python-regex-in-50-minutes", "Python Regex 50 分鐘", "Python 實際應用", "https://www.youtube.com/watch?v=CpW8sLapu1g"],
  ["minijin-ai-rp-lab", "Minijin 的 AI RP 實驗室", "LLM 原理＋酒館實戰＋工具", "https://stwiki.minijinlab.com/"],
  ["cocos-home-sillytavern", "Coco's Home", "AI RP 原理＋提示詞理解", "https://cocos-homes.com/writing"],
  ["sillytavern-beginner-notion", "SillyTavern 酒館新手向基礎教學", "繁中酒館新手入門", "https://cooperative-witness-d1f.notion.site/SillyTavern-32642e22bd15806285fff98e8b4e5880"],
  ["feishu-sillytavern-wiki", "飛書文件", "Wiki 型酒館資料", "https://sqivg8d05rm.feishu.cn/wiki/QKkYwUsGAivp4ukhvBRcYlf6nCd"],
  ["opizontas-wiki", "旅途 Wiki", "完整百科型知識庫", "https://wiki.opizontas.org/"],
  ["laopobao-tutorial", "老婆宝的教程", "手把手圖文操作教學", "https://doc.laopobao.online/"],
] as const;

test("recommended resources preserve the supplied categories, order, positioning and URLs", () => {
  assert.deepEqual(resourceCategories.map((category) => category.title), ["正規表達式資源", "SillyTavern／酒館資源"]);
  assert.equal(resourceItems.length, 10);
  assert.deepEqual(resourceItems.map((item) => [item.id, item.comparisonLabel, item.positioning, item.url]), expectedResources);
  assert.deepEqual(resourceItems.map((item) => item.category), ["regex", "regex", "regex", "regex", "sillytavern", "sillytavern", "sillytavern", "sillytavern", "sillytavern", "sillytavern"]);
});

test("recommended resources have unique ids, titles and complete locked copy", () => {
  assert.equal(new Set(resourceItems.map((item) => item.id)).size, resourceItems.length);
  assert.equal(new Set(resourceItems.map((item) => item.title)).size, resourceItems.length);

  for (const item of resourceItems) {
    assert.match(item.url, /^https:\/\//, item.id);
    assert.ok(item.description.length >= 1, item.id);
    assert.ok(item.description.every((paragraph) => paragraph.trim().length > 0), item.id);
    assert.ok(item.suitableFor.trim().length > 0, item.id);
    assert.ok(item.positioning.trim().length > 0, item.id);
  }
});

test("recommendation copy retains supplied wording that must not be editorially rewritten", () => {
  const copy = resourceItems.flatMap((item) => [item.title, ...item.description, item.suitableFor, item.positioning]).join("\n");
  for (const marker of [
    "逐段解釋每個語法的作用",
    "專門用來視覺化修改 Regex UI 的 CSS／HTML 編輯器",
    "電話號碼、Email、日期格式",
    "文字搜尋、資料擷取、格式判斷與字串處理",
    "繁中轉換工具箱、聊天紀錄搬家",
    "Main Prompt、World Info、Persona Description、Chat History",
    "Railway、GCP 等雲端部署方式",
    "世界書觸發方式、插入位置、Regex 查找與替換",
    "Docker、Cloudflare、SSL",
  ]) assert.match(copy, new RegExp(marker), marker);
  assert.doesNotMatch(copy, /目前公開連結受到飛書的平台存取限制/);
});
