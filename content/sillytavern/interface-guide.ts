import type { SetupScreenshotBlock } from "../../lib/content/setup-screenshot.ts";

export interface SillyTavernInterfacePanel {
  id: string;
  number: string;
  title: string;
  outcome: string;
  screenshot: SetupScreenshotBlock;
  callouts: Array<{
    label: string;
    description: string;
  }>;
}

export const sillyTavernCaptureProfile = {
  version: "1.18.0",
  versionNote: "版本由圖片提供者確認。",
  addedAt: "2026-08-15",
  verifiedAt: "2026-08-15",
  interfaceLanguage: "繁體中文",
  theme: "深色",
} as const;

export const sillyTavernTestModeScreenshot: SetupScreenshotBlock = {
  src: "/images/sillytavern/04-test-mode.webp",
  alt: "SillyTavern Regex 測試模式(Test Mode)，以包含 thinking 標籤的輸入(Input) 測試隱藏規則，輸出(Output) 只留下思考鏈標記",
  caption: "圖 4：正式啟用前，使用測試模式(Test Mode) 比對輸入(Input) 與輸出(Output)，確認 thinking 內容已被移除。",
  width: 798,
  height: 1_231,
};

export const sillyTavernInterfacePanels: SillyTavernInterfacePanel[] = [
  {
    id: "find-regex-area",
    number: "01",
    title: "找到正規表示式(Regex) 區域",
    outcome: "知道從上方工具列進入哪個擴充功能區域。",
    screenshot: {
      src: "/images/sillytavern/01-find-regex-area.webp",
      alt: "SillyTavern 擴充功能(Extensions) 面板，標示上方擴充功能圖示與正規表示式(Regex) 區域",
      caption: "圖 1：先開啟擴充功能(Extensions)，再展開正規表示式(Regex) 主面板。",
      width: 1_178,
      height: 1_194,
    },
    callouts: [
      {
        label: "擴充功能入口(Extensions)",
        description: "這是上方工具列的積木圖示。點開後會看到 SillyTavern 的各種擴充功能設定；正規表示式(Regex) 不在一般設定頁裡，所以第一步要先從這裡進入。",
      },
      {
        label: "正規表示式區域(Regex)",
        description: "在擴充功能(Extensions) 面板中找到正規表示式(Regex) 並展開，就會看到規則管理畫面。之後不論要新增、匯入、停用或修改規則，都會回到這個區域操作。",
      },
    ],
  },
  {
    id: "regex-panel-overview",
    number: "02",
    title: "正規表示式(Regex) 主面板介紹",
    outcome: "分辨新增工具、管理工具，以及全域腳本(Global scripts)、預設腳本(Preset scripts)、區域腳本(Scoped scripts) 三種清單。",
    screenshot: {
      src: "/images/sillytavern/02-regex-panel-overview.webp",
      alt: "SillyTavern Regex 主面板，標示新增與管理工具以及三種 script 清單",
      caption: "圖 2：正規表示式(Regex) 主面板集中管理新增工具、正規表示式預設組(Regex Presets) 與各範圍的 scripts。",
      width: 923,
      height: 1_190,
    },
    callouts: [
      {
        label: "新增全域、預設或區域腳本(New Global, Preset, or Scoped script)",
        description: "這三個按鈕都是用來建立新規則，差別在規則會放在哪裡、影響哪些對話。還不確定怎麼選時，可以先想「所有角色都要用」還是「只有這個角色要用」；前者選全域腳本(Global scripts)，後者選區域腳本(Scoped scripts)。",
      },
      {
        label: "匯入腳本(Import script)",
        description: "用來載入別人分享給你的規則，或把先前匯出的規則放回 SillyTavern。匯入後仍要檢查尋找正規表示式(Find Regex)、取代為(Replace With)、影響條目(Affects) 和啟用狀態，不要假設匯入完成就一定適合目前的聊天。",
      },
      {
        label: "批次編輯(Bulk Edit)",
        description: "當規則很多時，可以一次整理多條 scripts，不必逐條打開編輯器。剛開始只有一兩條規則時通常用不到，等清單變長再使用即可。",
      },
      {
        label: "除錯器(Debugger)",
        description: "規則看起來正確、實際聊天卻沒有變化時，可以從這裡檢查執行情況。它的用途是幫你縮小問題範圍，例如規則根本沒執行、沒有匹配到文字，或被其他規則再次改掉。",
      },
      {
        label: "正規表示式預設組(Regex Presets)",
        description: "正規表示式預設組(Regex Presets) 可以把不同用途的規則整理成不同組合，再依需要切換。例如一組專門處理一般聊天，另一組處理特殊格式；切換前要確認目前選到的是哪一組。",
      },
      {
        label: "全域腳本(Global scripts)",
        description: "放在這裡的規則會套用到所有角色，適合每次聊天都需要的共用處理。因為影響範圍最大，測試中的規則不要太早放到全域腳本(Global scripts)，以免其他角色也被意外修改。",
      },
      {
        label: "預設腳本(Preset scripts)",
        description: "這類規則跟著目前選擇的正規表示式預設組(Regex Presets) 使用，換到別的 preset 後可能就不會出現或生效。適合把一整套互相關聯的規則放在一起管理。",
      },
      {
        label: "區域腳本(Scoped scripts)",
        description: "只對目前角色生效，適合角色專屬的標籤、排版或內容清理。規則會跟角色資料放在一起；若你不希望改動影響其他角色，通常可以先從區域腳本(Scoped scripts) 開始測試。",
      },
    ],
  },
  {
    id: "regex-editor-overview",
    number: "03",
    title: "Regex 規則腳本(Regex script) 編輯器介紹",
    outcome: "知道規則內容、影響條目與執行方式分別在哪裡設定。",
    screenshot: {
      src: "/images/sillytavern/03-regex-editor-overview.webp",
      alt: "SillyTavern Regex script 編輯器，標示核心欄位、影響條目與執行選項",
      caption: "圖 3：一條 Regex 規則腳本(Regex script) 的內容、影響條目(Affects) 及暫時性(Ephemerality) 都集中在編輯器中。",
      width: 889,
      height: 1_191,
    },
    callouts: [
      {
        label: "腳本名稱(Name)",
        description: "這個名稱只用來幫你辨認規則，不會參與文字匹配。建議直接寫出用途，例如「隱藏 thinking」或「story 卡片排版」，之後看到清單就知道它在做什麼。",
      },
      {
        label: "尋找正規表示式(Find Regex)",
        description: "在這裡告訴 SillyTavern「要找哪一段文字」。要填入完整的 /pattern/flags，例如結尾的 g 表示同一則訊息中出現多次時要全部處理；寫錯時通常會完全找不到，或抓到比預期更多的內容。",
      },
      {
        label: "取代為(Replace With)",
        description: "在這裡決定找到文字後要換成什麼。可以填一般文字、HTML，或用 $1、$2 放回捕捉到的內容；如果欄位真的留白，匹配到的整段文字就會被刪除。畫面上的灰字只是操作提示，不代表已經填入內容。",
      },
      {
        label: "修剪掉(Trim Out)",
        description: "這是進階用的第二層清理：先找到整段內容，再從每個匹配結果裡移除指定片段，最後才進行取代為(Replace With)。多數基本規則不需要設定；若不清楚用途，先留空比較安全。",
      },
      {
        label: "影響條目(Affects)",
        description: "這裡決定規則要處理哪一種文字。課程中的標籤通常出現在模型回覆，所以先只勾「AI 輸出(AI Response)」；若勾錯到「使用者輸入(User Input)」或其他來源，即使 Regex 本身正確，也不會處理你正在看的 AI 回覆。",
      },
      {
        label: "停用(Disabled)、編輯時執行(Run On Edit) 等其他選項",
        description: "停用(Disabled) 是暫停這條規則，保留設定但不讓它在一般聊天流程中自動作用；編輯時執行(Run On Edit) 則會在你編輯訊息時重新套用規則。初次設定時先不要勾停用(Disabled)，編輯時執行(Run On Edit) 可等確定需要編輯後重跑再開啟。",
      },
      {
        label: "巨集替換模式(Macros in Find Regex)",
        description: "SillyTavern 可以先把 {{user}}、{{char}} 之類的巨集換成實際名稱，再拿結果做匹配。若你的 Regex 只是找固定標籤，例如 <thinking>，通常保持「不替換（純文字匹配）(Don't Substitute)」即可。",
      },
      {
        label: "暫時性(Ephemerality)",
        description: "這裡決定 Regex 的結果只改你眼前看到的畫面，還是也改送給 AI 的內容。做隱藏標籤或卡片排版時，通常勾「僅修改聊天顯示(Alter Chat Display)」最安全，因為原始聊天記錄不會被直接改寫；只有確定要改變 AI 後續讀到的內容時，才考慮其他選項。",
      },
    ],
  },
];
