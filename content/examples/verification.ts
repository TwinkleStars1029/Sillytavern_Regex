export interface ExampleVerificationCase {
  id: string;
  label: string;
  input: string;
  expectedOutput: string;
  mode?: "rule" | "pipeline";
}

export const exampleVerificationCases: Record<string, ExampleVerificationCase[]> = {
  "ex-hide-thinking": [
    { id: "multiple", label: "刪除多段並保留正文", input: "<thinking>A</thinking>\n<thinking>B</thinking>\n<story>C</story>", expectedOutput: "<story>C</story>" },
    { id: "unclosed", label: "缺尾標籤時保留原文", input: "<thinking>A<story>B</story>", expectedOutput: "<thinking>A<story>B</story>" },
  ],
  "ex-strip-tags": [
    { id: "multiple", label: "只刪多組開尾標籤", input: "<thinking>A</thinking>+<thinking>B</thinking>", expectedOutput: "A+B" },
    { id: "attribute", label: "含屬性的開頭標籤不會被完整處理", input: "<thinking role=\"note\">A</thinking>", expectedOutput: "<thinking role=\"note\">A" },
  ],
  "ex-tag-alternation": [
    { id: "mismatched", label: "開尾名稱不同時保留原文", input: "<story>A</content>", expectedOutput: "<story>A</content>" },
    { id: "whitespace", label: "移除正文兩側排版空白", input: "<content>\n  台詞  \n</content>", expectedOutput: "台詞" },
  ],
  "ex-stop-content": [
    { id: "content", label: "保留 content 停止標籤", input: "<thinking>A\n<content>B</content>", expectedOutput: "<content>B</content>" },
    { id: "missing-stop", label: "沒有停止標籤時保留原文", input: "<thinking>A", expectedOutput: "<thinking>A" },
  ],
  "ex-story-card": [
    { id: "multiple", label: "渲染多段 story", input: "<story>A</story>\n<story>B</story>", expectedOutput: "<div class=\"story-card\"><div class=\"story-content\">A</div></div>\n<div class=\"story-card\"><div class=\"story-content\">B</div></div>" },
    { id: "rerun", label: "已渲染卡片重跑時保持不變", input: "<div class=\"story-card\"><div class=\"story-content\">A</div></div>", expectedOutput: "<div class=\"story-card\"><div class=\"story-content\">A</div></div>" },
  ],
  "ex-affair-card": [
    { id: "present", label: "允許 present 白名單值", input: "<story type=\"present\">現在</story>", expectedOutput: "<div class=\"story-card type-present\"><div>現在</div></div>" },
    { id: "unknown", label: "未知類型保留原文", input: "<story type=\"danger\">未知</story>", expectedOutput: "<story type=\"danger\">未知</story>" },
  ],
  "ex-variable-card": [
    { id: "multiline", label: "除錯卡保留多行內容", input: "<UpdateVariable>A\nB</UpdateVariable>", expectedOutput: "<div class=\"variable-debug\"><pre>A\nB</pre></div>" },
    { id: "unclosed", label: "缺尾標籤時保留原文", input: "<UpdateVariable>[]", expectedOutput: "<UpdateVariable>[]" },
  ],
  "ex-analysis-json": [
    { id: "multiline", label: "分開多行說明與 JSON", input: "<UpdateVariable>\n<Analysis>A\nB</Analysis>\n<JSONPatch>[1]</JSONPatch>\n</UpdateVariable>", expectedOutput: "<div class=\"variable-card\"><div>A\nB</div><pre>[1]</pre></div>" },
    { id: "missing-json", label: "缺少 JSONPatch 時保留原文", input: "<UpdateVariable><Analysis>A</Analysis></UpdateVariable>", expectedOutput: "<UpdateVariable><Analysis>A</Analysis></UpdateVariable>" },
  ],
  "ex-choice-button": [
    { id: "multiple", label: "渲染多個 choice 且保留 story", input: "<story>Q</story><choice text=\"A\">甲</choice><choice text=\"B\">乙</choice>", expectedOutput: "<story>Q</story><div class=\"choice-card\"><strong>A</strong><span>甲</span></div><div class=\"choice-card\"><strong>B</strong><span>乙</span></div>" },
    { id: "single-quotes", label: "屬性改用單引號時保留原文", input: "<choice text='A'>甲</choice>", expectedOutput: "<choice text='A'>甲</choice>" },
  ],
  "ex-action-button": [
    { id: "complete", label: "完整雙區塊才渲染", input: "<UpdateVariable><Analysis>A</Analysis><JSONPatch>[]</JSONPatch></UpdateVariable>", expectedOutput: "<div class=\"variable-card\"><div>A</div><pre>[]</pre></div>" },
    { id: "missing-analysis", label: "缺少 Analysis 時保留原文", input: "<UpdateVariable><JSONPatch>[]</JSONPatch></UpdateVariable>", expectedOutput: "<UpdateVariable><JSONPatch>[]</JSONPatch></UpdateVariable>" },
  ],
  "ex-output-pipeline": [
    { id: "rerun", label: "完整管線重跑時保持不變", mode: "pipeline", input: "<div class=\"story-card\"><div class=\"story-content\">正文</div></div>\n<div class=\"variable-card\"><div class=\"variable-analysis\">A</div><pre class=\"variable-json\">[]</pre></div>", expectedOutput: "<div class=\"story-card\"><div class=\"story-content\">正文</div></div>\n<div class=\"variable-card\"><div class=\"variable-analysis\">A</div><pre class=\"variable-json\">[]</pre></div>" },
  ],
  "ex-fold-reasoning": [
    { id: "multiple", label: "摺疊多段 thinking", input: "<thinking>A</thinking><thinking>B</thinking>", expectedOutput: "<details class=\"thinking-box\"><summary>內部思考</summary><div>A</div></details><details class=\"thinking-box\"><summary>內部思考</summary><div>B</div></details>" },
    { id: "unclosed", label: "缺尾標籤時保留原文", input: "<thinking>A", expectedOutput: "<thinking>A" },
  ],
  "ex-wi-character-alias": [
    { id: "short-name", label: "簡稱也會命中", input: "佐助沒有回答。", expectedOutput: "【佐助條目命中】沒有回答。" },
    { id: "unrelated", label: "其他人物不會命中", input: "鳴人走進房間。", expectedOutput: "鳴人走進房間。" },
  ],
  "ex-wi-location-alias": [
    { id: "alternate-script", label: "日文漢字別名會命中", input: "目的地是木ノ葉隠れ。", expectedOutput: "目的地是【木葉條目命中】。" },
    { id: "other-village", label: "其他村落不會命中", input: "目的地是砂隱村。", expectedOutput: "目的地是砂隱村。" },
  ],
  "ex-wi-precise-event": [
    { id: "exact", label: "完整事件名稱會命中", input: "黑門事件仍未落幕。", expectedOutput: "【黑門事件條目命中】仍未落幕。" },
    { id: "ordinary-door", label: "普通的門不會命中", input: "請把黑色的門關上。", expectedOutput: "請把黑色的門關上。" },
  ],
  "ex-wi-speaker-action": [
    { id: "player", label: "玩家訊息中的行動會命中", input: "\x01玩家:打開寶箱", expectedOutput: "【玩家開箱條目命中】" },
    { id: "character", label: "角色訊息中的同一句不會命中", input: "\x01角色:我會打開寶箱", expectedOutput: "\x01角色:我會打開寶箱" },
  ],
  "ex-wi-negative-context": [
    { id: "candidate", label: "地點語境先成為候選", input: "龍之谷位於北方。", expectedOutput: "【龍之谷候選】位於北方。" },
    { id: "key-only", label: "同名遊戲仍會通過 Key，須交給 Filter 排除", input: "登入龍之谷遊戲伺服器。", expectedOutput: "登入【龍之谷候選】遊戲伺服器。" },
  ],
};
