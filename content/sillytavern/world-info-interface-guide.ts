import type { SetupScreenshotBlock } from "../../lib/content/setup-screenshot.ts";

export interface WorldInfoInterfacePanel {
  id: string;
  number: string;
  title: string;
  outcome: string;
  lessons: string[];
  screenshot: SetupScreenshotBlock;
  callouts: Array<{
    label: string;
    description: string;
  }>;
}

export const worldInfoCaptureProfile = {
  version: "1.18.0",
  commit: "51ad27f",
  versionNote: "由 SillyTavern 1.18.0 tag 的隔離本機環境實機核對。",
  addedAt: "2026-08-22",
  verifiedAt: "2026-08-22",
  interfaceLanguage: "繁體中文",
  theme: "深色",
} as const;

export const worldInfoInterfacePanels: WorldInfoInterfacePanel[] = [
  {
    id: "world-info-overview",
    number: "05",
    title: "找到並管理世界書",
    outcome: "知道從哪裡開啟世界書、選擇編輯檔案，以及新增或管理條目。",
    lessons: ["lesson-16"],
    screenshot: {
      src: "/images/sillytavern/05-world-info-overview.webp",
      alt: "SillyTavern 世界／知識書面板，顯示世界書選擇器、全域啟動設定、建立與管理工具，以及佐助人物設定條目摘要",
      caption: "圖 5：開啟世界資訊(World Info)後，可在世界／知識書(Worlds/Lorebooks)面板選擇檔案、管理條目並展開全域啟動設定。",
      width: 800,
      height: 400,
    },
    callouts: [
      {
        label: "世界資訊入口(World Info)",
        description: "從上方工具列的書本圖示開啟這個面板。繁中介面同時使用「世界資訊」與「世界／知識書」；課程統稱為世界書。",
      },
      {
        label: "所有聊天啟用中的世界書(Active World(s) for all chats)",
        description: "決定哪些世界書會作為所有聊天的全域來源。這和目前正在編輯哪一本是兩件事。",
      },
      {
        label: "建立與選擇編輯(Create and Pick to Edit)",
        description: "先建立或選擇一本世界書，再新增條目。匯入、匯出、重新命名、複製與刪除工具位於同一列。",
      },
      {
        label: "條目摘要",
        description: "收合狀態先顯示標題／備註、啟用狀態、插入位置(Position)、順序(Order)與 Trigger %；展開後才會看到 Key、Filter、Content 等完整欄位。",
      },
    ],
  },
  {
    id: "world-info-entry-overview",
    number: "06",
    title: "認識一筆世界書條目",
    outcome: "找到標題、Key、Optional Filter、Scan Depth、Content 與遞迴欄位。",
    lessons: ["lesson-16", "lesson-17", "lesson-18"],
    screenshot: {
      src: "/images/sillytavern/06-world-info-entry-overview.webp",
      alt: "展開的 SillyTavern 世界書條目，填有佐助人物設定、Regex Key、選填過濾器、掃描深度、內容與遞迴選項",
      caption: "圖 6：展開條目後，主要關鍵字(Primary Keywords)、選填過濾器(Optional Filter)與內容(Content)位於同一筆條目中；世界書 Key 沒有 Replace 欄位。",
      width: 800,
      height: 930,
    },
    callouts: [
      {
        label: "標題／備註(Memo/Title)",
        description: "只供作者辨識與管理。示範填入「佐助人物設定」；這段文字不會因條目命中就自動送給模型。",
      },
      {
        label: "主要關鍵字(Primary Keywords)",
        description: "一般 Key 與 `/pattern/flags` 格式的 Regex Key 都放在這裡。圖中的 `/(?:…)/` 類型寫法只負責判斷是否命中，不執行 Replace。",
      },
      {
        label: "邏輯與選填過濾器(Logic and Optional Filter)",
        description: "Primary Key 先指出主題，再用 AND ANY、AND ALL、NOT ALL 或 NOT ANY 加入第二層語境。過濾器也支援 Regex。",
      },
      {
        label: "掃描深度(Scan Depth)",
        description: "條目中的值會覆寫全域掃描深度。除錯時不要只檢查全域設定。",
      },
      {
        label: "內容(Content)",
        description: "條目通過條件與預算後，這裡的文字才是準備插入 Prompt 的知識。內容應能獨立理解。",
      },
      {
        label: "遞迴控制",
        description: "不可遞迴、防止進一步遞迴與延遲遞迴處理不同方向的條目關聯；第 20 課再完整設計。",
      },
    ],
  },
  {
    id: "world-info-activation-settings",
    number: "07",
    title: "全域掃描、預算與遞迴設定",
    outcome: "能區分 Key 本身與全域掃描範圍、預算、遞迴及插入策略。",
    lessons: ["lesson-19", "lesson-20"],
    screenshot: {
      src: "/images/sillytavern/07-world-info-activation-settings.webp",
      alt: "展開的 SillyTavern 全域世界資訊啟動設定，包含掃描深度、上下文百分比、預算上限、遞迴、包含名稱與插入策略",
      caption: "圖 7：全域世界資訊／知識書啟動設定控制掃描範圍、Prompt 空間、遞迴與多來源插入策略；Pattern 正確仍可能被這一層限制。",
      width: 800,
      height: 930,
    },
    callouts: [
      {
        label: "掃描深度(Scan Depth)",
        description: "決定一般聊天往回掃描多少則。值為 1 時只掃描最近一則；條目可另行覆寫。",
      },
      {
        label: "上下文百分比(Context %)與預算上限(Budget Cap)",
        description: "共同限制世界書可使用的 Prompt 空間。Key 命中不代表一定還有空間插入 Content。",
      },
      {
        label: "包含名稱(Include Names)",
        description: "啟用後，掃描文字會包含發話者名稱前綴。指定發話者的 Regex 必須依實際掃描格式驗證。",
      },
      {
        label: "遞迴掃描(Recursive Scan)與最大遞迴步數(Max Recursion Steps)",
        description: "遞迴讓已啟用條目的 Content 繼續觸發其他條目。最大遞迴步數與最小啟動次數互斥。",
      },
      {
        label: "完全配對(Match Whole Words)",
        description: "英文可用來避免匹配單字片段；中文不以空白分詞，通常不應依賴這個設定當作中文詞界。",
      },
      {
        label: "插入策略(Insertion Strategy)",
        description: "多個來源同時提供世界書時，決定全域與角色知識書的優先關係；它不取代單筆條目的插入位置(Position)與順序(Order)。",
      },
    ],
  },
  {
    id: "world-info-content-recursion",
    number: "08",
    title: "Content、群組與遞迴責任",
    outcome: "知道條目插入什麼、是否能互相觸發，以及多筆競爭時如何取捨。",
    lessons: ["lesson-20"],
    screenshot: {
      src: "/images/sillytavern/08-world-info-content-recursion.webp",
      alt: "SillyTavern 世界書條目下半部，顯示 Content、不可遞迴、防止進一步遞迴、延遲遞迴、納入群組與角色篩選",
      caption: "圖 8：Content 下方集中管理遞迴、群組、黏性、冷卻與角色篩選；設計多條目協議時要逐筆記錄這些責任。",
      width: 800,
      height: 860,
    },
    callouts: [
      {
        label: "內容(Content)",
        description: "這是實際準備插入 Prompt 的文字，也可能在遞迴掃描時提到其他條目的 Key。",
      },
      {
        label: "不可遞迴(Exclude from recursion)",
        description: "這筆條目不能被其他條目的 Content 透過遞迴啟用，但仍可在初次掃描中命中。",
      },
      {
        label: "防止進一步遞迴(Prevent further recursion)",
        description: "這筆條目啟用後，其 Content 不再向下觸發其他條目，適合明確的停止點。",
      },
      {
        label: "延遲遞迴(Delay until recursion)",
        description: "條目不參與初次匹配，只在遞迴階段取得啟用機會。",
      },
      {
        label: "納入群組(Inclusion Group)",
        description: "多筆同群組條目同時符合時，只選一筆；Group Weight、優先處理與群組評分會影響選擇。",
      },
    ],
  },
  {
    id: "world-info-matching-sources",
    number: "09",
    title: "額外匹配來源",
    outcome: "能確認 Regex 除了聊天訊息，是否還會掃描角色、場景或 Persona 資料。",
    lessons: ["lesson-19"],
    screenshot: {
      src: "/images/sillytavern/09-world-info-matching-sources.webp",
      alt: "展開的 SillyTavern 額外匹配來源區域，列出角色描述、角色個性、場景設想、使用者角色描述、角色備註與創作者備註",
      caption: "圖 9：額外匹配來源(Additional matching sources)可把角色與 Persona 資料加入比對；先確認來源，再判斷 Regex 是否寫錯。",
      width: 800,
      height: 930,
    },
    callouts: [
      {
        label: "角色描述(Character Description)",
        description: "讓條目 Key 同時比對角色描述；適合跨角色共用世界書，但也可能讓條目在聊天尚未提及時就命中。",
      },
      {
        label: "角色個性(Character Personality)與場景設想(Scenario)",
        description: "把角色卡中的個性摘要或場景加入匹配來源。除錯時要把這些文字列入正反例。",
      },
      {
        label: "使用者角色描述(Persona Description)",
        description: "依目前選取的 Persona 描述匹配，切換 Persona 後結果可能改變。",
      },
      {
        label: "角色備註(Character's Note)與創作者備註(Creator's Notes)",
        description: "這些資料不一定出現在一般聊天或最終 Prompt，仍可成為世界書的匹配來源。",
      },
    ],
  },
];
