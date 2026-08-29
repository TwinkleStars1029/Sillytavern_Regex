import type { GlossaryCategory } from "../../lib/library/types.ts";

export const glossaryGapPriorities = ["high", "medium", "low"] as const;
export type GlossaryGapPriority = (typeof glossaryGapPriorities)[number];

export interface GlossaryGapCandidate {
  id: string;
  termEn: string;
  termZh: string;
  aliases: string[];
  category: GlossaryCategory;
  priority: GlossaryGapPriority;
  rationale: string;
}

const candidate = (
  id: string,
  termEn: string,
  termZh: string,
  aliases: string[],
  category: GlossaryCategory,
  priority: GlossaryGapPriority,
  rationale: string,
): GlossaryGapCandidate => ({ id, termEn, termZh, aliases, category, priority, rationale });

export const glossaryGapCandidates: GlossaryGapCandidate[] = [
  candidate("gl-regex", "Regex", "正規表示式", [], "regex", "high", "課程主題本身尚無獨立字典定義。"),
  candidate("gl-replace", "Replace With", "取代為", ["Replace", "替換欄位"], "regex", "high", "與 Pattern 並列的核心操作，新手容易混淆尋找與替換。"),
  candidate("gl-escaping", "Escaping", "跳脫", ["跳脫字元"], "regex", "high", "特殊字元教學的核心概念。"),
  candidate("gl-wildcard", "Wildcard", "萬用字元", [], "regex", "medium", "用來解釋點號的匹配角色。"),
  candidate("gl-quantifier", "Quantifier", "量詞", [], "regex", "high", "貫穿星號、加號、問號與貪婪行為。"),
  candidate("gl-character-class", "Character class", "字元類別", ["字元集合"], "regex", "medium", "讀懂方括號與空白類別時需要。"),
  candidate("gl-non-capturing-group", "Non-capturing group", "非捕獲組", [], "regex", "medium", "與捕獲組責任不同，課程已明確對照。"),
  candidate("gl-html", "HTML", "超文字標記語言", [], "programming-data", "high", "從輸出資料到卡片顯示的關鍵分層概念。"),
  candidate("gl-css", "CSS", "階層式樣式表", [], "programming-data", "high", "課程反覆區分結構與外觀責任。"),
  candidate("gl-json", "JSON", "JavaScript 物件表示法", [], "programming-data", "high", "JSONPatch 的資料基礎，也用於解釋 Regex 的處理邊界。"),
  candidate("gl-javascript", "JavaScript", "JavaScript 程式語言", [], "programming-data", "medium", "說明網頁互動、Regex 引擎與執行行為的來源。"),
  candidate("gl-html-attribute", "HTML attribute", "HTML 屬性", [], "programming-data", "medium", "將資料放入標籤屬性時需要單獨解釋安全邊界。"),
  candidate("gl-data-attribute", "data-* attribute", "data-* 資料屬性", ["data attribute", "資料屬性"], "programming-data", "medium", "視覺元件與真實互動間的資料橋樑。"),
  candidate("gl-output-contract", "Output contract", "輸出契約", [], "programming-data", "high", "後五課用來判定結構完整性的核心方法。"),
  candidate("gl-data-flow", "Data flow", "資料流", ["Pipeline", "處理管線"], "programming-data", "high", "用來追蹤多條規則的輸入、輸出與除錯順序。"),
  candidate("gl-idempotency", "Idempotency", "冪等性", ["冪等", "重跑不變", "Idempotent"], "programming-data", "medium", "解釋同一條規則重複執行時的穩定性。"),
  candidate("gl-fallback", "Fallback", "備援處理", ["備援規則"], "programming-data", "medium", "用來處理輸入結構不完整或較舊格式。"),
  candidate("gl-markdown", "Markdown", "Markdown 標記語言", [], "programming-data", "low", "課程內容與顯示格式會提及，但不是主線。"),
  candidate("gl-api", "API", "應用程式介面", [], "programming-data", "low", "僅在輸出與外部系統邊界中出現。"),
  candidate("gl-reasoning", "Reasoning", "推理欄位", ["推理來源"], "sillytavern", "high", "SillyTavern 中與 AI Response 不同的文字來源。"),
  candidate("gl-regex-script", "Regex script", "Regex 規則腳本", [], "sillytavern", "high", "連結教材 Regex 與 SillyTavern 規則實體。"),
  candidate("gl-test-mode", "Test Mode", "測試模式", [], "sillytavern", "medium", "附錄中用於驗證規則是否即時生效。"),
  candidate("gl-macros", "Macros in Find Regex", "巨集替換模式", ["Macros", "巨集"], "sillytavern", "medium", "影響 Find Regex 是否會先展開 SillyTavern 變數。"),
  candidate("gl-depth-range", "Min Depth / Max Depth", "最小／最大訊息深度", ["Min Depth", "Max Depth"], "sillytavern", "medium", "控制規則套用的訊息深度範圍。"),
  candidate("gl-run-on-edit", "Run On Edit", "編輯時執行", [], "sillytavern", "low", "只在特定編輯流程中需要，非課程預設。"),
];
