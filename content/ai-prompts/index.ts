export type AiPromptId = "learn" | "debug" | "generate" | "extend";

export type AiPromptItem = {
  readonly id: AiPromptId;
  readonly title: string;
  readonly summary: string;
  readonly useWhen: string;
  readonly prompt: string;
  readonly placeholders: readonly string[];
  readonly relatedLinks: readonly {
    readonly href: string;
    readonly label: string;
  }[];
};

const sourceReadingRule =
  "開始前請先告訴我你是否成功讀取內容。若無法存取連結，請直接請我貼上相關段落，不要猜測頁面內容。";

export const aiPromptItems = [
  {
    id: "learn",
    title: "看懂一篇教材",
    summary: "把本站教材交給你的 AI，請它先建立直覺，再拆解實際 Regex 與常見誤解。",
    useWhen: "適合你在剛打開一篇課程、看得懂字但還抓不到整體用途時使用。",
    prompt: `我正在學習 SillyTavern Regex。請閱讀以下公開教材：
{教材頁面或 GitHub 檔案連結}

${sourceReadingRule}

請把我當成程度為「{完全初學／已有基礎／想深入理解}」的學習者，使用繁體中文完成：
1. 用一句話說明這篇內容要解決什麼問題。
2. 先用生活化比喻建立直覺，再解釋實際機制。
3. 拆解文中的 Regex；逐段說明 Find、Flags 與 Replace。
4. 提供一組新的輸入與輸出範例。
5. 指出兩個常見誤解或失敗情境。
6. 出一題小練習，先不要公布答案，等我作答後再檢查。

請把回答分成「教材直接支持的內容」、「你的推論」與「需要另外查證的事項」。`,
    placeholders: ["{教材頁面或 GitHub 檔案連結}", "{完全初學／已有基礎／想深入理解}"],
    relatedLinks: [
      { href: "/learn", label: "課程總覽" },
      { href: "/learn/introduction", label: "課程前言" },
      { href: "/glossary", label: "術語字典" },
    ],
  },
  {
    id: "debug",
    title: "找出 Regex 為什麼沒作用",
    summary: "把最小可重現資料一次交給 AI，讓它分辨是 Regex 寫法問題還是 SillyTavern 掛載問題。",
    useWhen: "適合你在 Playground 有結果、酒館裡卻沒作用，或輸出和預期差一點點時使用。",
    prompt: `我正在 SillyTavern 使用 Regex，但結果不符合預期。以下是可重現資料：

用途：
{這條規則想完成什麼}

Find Regex：
{貼上 Regex}

Flags：
{例如 g、i、s；沒有則寫「無」}

Replace With：
{貼上替換字串}

輸入文字：
{貼上最小可重現輸入}

預期輸出：
{貼上預期結果}

實際輸出或錯誤：
{貼上實際結果}

執行位置或設定：
{例如 AI Response、User Input、Run On Edit、Markdown Only；不知道可寫「不確定」}

請先檢查資料是否足以判斷；不足時只詢問最關鍵的補充資訊。資料足夠後：
1. 指出最可能原因，並引用上方哪一項資料支持判斷。
2. 提供最小修改版本，不要改變未提到的行為。
3. 逐段解釋修正版。
4. 列出至少 5 組測試：正常、邊界、應匹配與不應匹配案例。
5. 區分 Regex 本身問題與 SillyTavern 掛載／作用範圍問題。
6. 若不確定目前 SillyTavern 版本行為，請明確標示，不要自行補完。`,
    placeholders: [
      "{這條規則想完成什麼}",
      "{貼上 Regex}",
      "{例如 g、i、s；沒有則寫「無」}",
      "{貼上替換字串}",
      "{貼上最小可重現輸入}",
      "{貼上預期結果}",
      "{貼上實際結果}",
      "{例如 AI Response、User Input、Run On Edit、Markdown Only；不知道可寫「不確定」}",
    ],
    relatedLinks: [
      { href: "/playground", label: "Regex Playground" },
      { href: "/sillytavern/regex", label: "Regex Extension 設定" },
      { href: "/examples", label: "案例庫" },
    ],
  },
  {
    id: "generate",
    title: "把文字需求轉成 Regex",
    summary: "先把需求、反例與要保留的內容講清楚，再請 AI 產生可測試的 Find／Flags／Replace。",
    useWhen: "適合你知道自己想刪掉、保留或轉換什麼，但還不知道 Regex 應該怎麼寫時使用。",
    prompt: `請替 SillyTavern 設計一條可測試的 Regex。先閱讀需求，不足時先問問題，不要直接猜測。

需求：
{描述想辨識、移除或轉換的文字}

範例輸入：
{至少提供一個完整輸入}

預期輸出：
{對應的完整輸出}

必須保留的內容：
{不可被刪除或改寫的部分}

不應匹配的案例：
{容易誤傷的文字}

執行環境：SillyTavern 的 JavaScript Regex。

請使用繁體中文提供：
1. Find Regex。
2. Flags，並解釋每個 flag 是否必要。
3. Replace With。
4. Regex 各部分的白話解釋。
5. 至少 5 組輸入、預期輸出的測試案例，其中包含空內容、多行文字與不應匹配案例。
6. 可能發生過度匹配、跨段落或效能問題的地方。
7. 若有兩種合理寫法，請先給較容易維護的一種，再說明另一種的取捨。

不要假設其他 Regex 引擎的特殊語法一定能在 JavaScript 使用。`,
    placeholders: [
      "{描述想辨識、移除或轉換的文字}",
      "{至少提供一個完整輸入}",
      "{對應的完整輸出}",
      "{不可被刪除或改寫的部分}",
      "{容易誤傷的文字}",
    ],
    relatedLinks: [
      { href: "/playground", label: "Regex Playground" },
      { href: "/cheatsheets", label: "Regex 模板速查" },
      { href: "/practice", label: "練習中心" },
    ],
  },
  {
    id: "extend",
    title: "規劃下一步延伸學習",
    summary: "讓 AI 先確認你的程度，再根據本站教材安排循序練習，而不是一次塞滿所有語法。",
    useWhen: "適合你剛學完一課，想把知識變成兩週內可執行的練習計畫時使用。",
    prompt: `請以以下公開教材作為主要教材：
{教材頁面或 GitHub 檔案連結}

${sourceReadingRule}

我的目前程度：
{我已經會什麼}

我的目標：
{例如能獨立寫角色卡排版 Regex、能替世界書建立索引、能看懂別人的規則}

我可投入的時間：
{例如每天 20 分鐘，共兩週}

請先用 3 題短問題確認我的程度，再依回答安排學習。教學時：
1. 每次只教一個新概念。
2. 先建立直覺，再說明語法與機制。
3. 優先使用 SillyTavern 情境與教材中的觀念。
4. 每個階段都提供可執行練習、預期結果與自我檢查方式。
5. 不要直接公布練習答案；等我作答後再給提示與講解。
6. 清楚區分教材內容、你的延伸推論與需要另外查證的版本資訊。`,
    placeholders: [
      "{教材頁面或 GitHub 檔案連結}",
      "{我已經會什麼}",
      "{例如能獨立寫角色卡排版 Regex、能替世界書建立索引、能看懂別人的規則}",
      "{例如每天 20 分鐘，共兩週}",
    ],
    relatedLinks: [
      { href: "/learn", label: "課程總覽" },
      { href: "/practice/challenges", label: "綜合挑戰" },
      { href: "/progress", label: "學習進度" },
    ],
  },
] satisfies readonly AiPromptItem[];

export function extractPromptPlaceholders(prompt: string): string[] {
  return [...prompt.matchAll(/\{[^{}]+\}/g)].map(([placeholder]) => placeholder);
}
