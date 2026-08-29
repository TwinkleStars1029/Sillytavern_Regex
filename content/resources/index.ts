export type ResourceCategoryId = "regex" | "sillytavern";

export type ResourceItem = {
  readonly id: string;
  readonly category: ResourceCategoryId;
  readonly title: string;
  readonly comparisonLabel: string;
  readonly url: string;
  readonly description: readonly string[];
  readonly suitableFor: string;
  readonly positioning: string;
};

export const resourceCategories = [
  { id: "regex", title: "正規表達式資源" },
  { id: "sillytavern", title: "SillyTavern／酒館資源" },
] satisfies readonly { readonly id: ResourceCategoryId; readonly title: string }[];

export const resourceItems = [
  {
    id: "regex101",
    category: "regex",
    title: "regex101",
    comparisonLabel: "regex101",
    url: "https://regex101.com/",
    description: [
      "regex101 是一款功能完整的線上正規表達式（Regular Expression）測試與除錯工具。輸入正規表示式與測試文字後，可以即時查看匹配結果，並逐段解釋每個語法的作用，非常適合一邊撰寫、一邊確認 Regex 是否符合預期。",
      "除了基本匹配外，也提供捕獲群組、替換結果、旗標設定、語法說明、效能資訊與測試功能，並支援 PCRE2、JavaScript、Python 等不同正規表示式環境。當遇到複雜 Regex、想確認哪個部分出了問題時，特別實用。",
    ],
    suitableFor: "學習 Regex、測試自己寫的表達式，以及實際開發時除錯與驗證。",
    positioning: "Regex 測試、分析與除錯",
  },
  {
    id: "regex-ui-lab",
    category: "regex",
    title: "Regex UI Lab",
    comparisonLabel: "Regex UI Lab",
    url: "https://regex-ui-lab-plus.netlify.app/",
    description: [
      "Regex UI Lab 是一款用來視覺化調整 Regex UI 的編輯工具。可以將現成的 UI 匯入後直接在預覽畫面中調整樣式，並支援 Risu 平台 Regex 的直接匯入與匯出，適合修改由 Regex 所建立的聊天介面、資訊欄與其他自訂 UI。",
      "工具可以透過快捷鍵直接從預覽區選取元件，快速定位到對應的 CSS 或 HTML；變數區也提供搜尋定位功能，減少在大量程式碼中手動尋找元件的時間。",
      "另外，它將常見的 CSS 設定，例如尺寸、間距、顏色等屬性轉換成視覺化控制介面，可以直接透過拉條或控制項調整，並即時查看畫面變化，降低修改 UI 時反覆尋找 CSS 屬性與數值的負擔。",
      "可以把它理解成： 「專門用來視覺化修改 Regex UI 的 CSS／HTML 編輯器」",
    ],
    suitableFor: "想修改或製作 Regex UI、調整 Risu Regex 介面，或希望用視覺化方式處理 CSS／HTML，而不想全部直接手改程式碼的使用者。",
    positioning: "Regex 視覺化學習",
  },
  {
    id: "regex-in-15-minutes",
    category: "regex",
    title: "YouTube｜15分鐘掌握 Regular Expressions（基礎＋應用題）",
    comparisonLabel: "15 分鐘 Regex",
    url: "https://www.youtube.com/watch?v=n_6TayWu6do&t=41s",
    description: [
      "這是一支以短時間建立 Regex 基礎概念為目標的正規表達式快速入門影片。內容從一般文字匹配開始，逐步介紹萬用字元、數量詞、數字與文字類別、字元集合、群組、邊界與其他常用語法。",
      "後半段透過電話號碼、Email、日期格式等實際題目示範如何組合不同 Regex 語法，也帶到文字替換與程式中的基本應用。適合先快速看過一次，建立完整概念後再進一步練習。",
    ],
    suitableFor: "第一次接觸 Regex，希望快速了解常見語法與實際用途的人。",
    positioning: "快速建立 Regex 基礎",
  },
  {
    id: "python-regex-in-50-minutes",
    category: "regex",
    title: "YouTube｜50分鐘學習 Python 正則表達式",
    comparisonLabel: "Python Regex 50 分鐘",
    url: "https://www.youtube.com/watch?v=CpW8sLapu1g",
    description: [
      "這是一支以 Python 實際使用正規表達式為主的教學影片。相較於只介紹 Regex 語法，它更偏向如何把正規表示式放進程式中，用來進行文字搜尋、資料擷取、格式判斷與字串處理。",
      "適合已經大致知道 Regex 是什麼，希望進一步把它應用到 Python 程式與資料處理工作中的使用者，也可以接在基礎 Regex 教學後繼續學習。",
    ],
    suitableFor: "有 Python 基礎，想將 Regex 實際應用在程式與資料處理上的人。",
    positioning: "Python 實際應用",
  },
  {
    id: "minijin-ai-rp-lab",
    category: "sillytavern",
    title: "Minijin 的 AI RP 實驗室",
    comparisonLabel: "Minijin 的 AI RP 實驗室",
    url: "https://stwiki.minijinlab.com/",
    description: [
      "Minijin 的 AI RP 實驗室是一套以 LLM 原理、AI RP、SillyTavern 實戰與玩家工具為核心的繁體中文知識站。特色是不只教酒館怎麼操作，而是先解釋 AI 為什麼會產生現在看到的行為，再把原理帶回 SillyTavern 的實際設定。",
      "網站設計了完整的學習路線，從 LLM 如何運作、上下文與記憶限制、模型盲區、提示詞與回覆品質，到 SillyTavern 架設、Gemini／Claude／OpenRouter／DeepSeek 等 API、角色卡、玩家人設、世界書、Regex、快速回覆、擴充、美化與進階參數都有涵蓋。",
      "另外還有繁中轉換工具箱、聊天紀錄搬家、推薦擴充、酒館助手、Memory Books、變數卡相關教學，以及簡繁術語整理與各類 FAQ，因此同時兼具教學站、知識庫與工具箱的功能。",
    ],
    suitableFor: "想從 LLM 原理開始理解 AI RP，並一路深入 SillyTavern 進階玩法與工具的使用者。",
    positioning: "LLM 原理＋酒館實戰＋工具",
  },
  {
    id: "cocos-home-sillytavern",
    category: "sillytavern",
    title: "Coco's Home－SillyTavern 教學",
    comparisonLabel: "Coco's Home",
    url: "https://cocos-homes.com/writing",
    description: [
      "Coco's Home 的 SillyTavern 系列是一套偏向觀念理解與提示詞設計的 AI RP 教學。內容不只介紹操作步驟，也會從大型語言模型、AI 幻覺與 AI RP 的互動方式開始，逐步解釋 SillyTavern 背後的工作方式。",
      "教學會進一步談到 API、雲端與本地模型、聊天補全參數、基礎提示詞與預設提示詞，並解釋 Main Prompt、World Info、Persona Description、Chat History 等資訊實際如何組成送給模型的上下文。",
      "因此它特別適合已經會基本操作，卻仍然疑惑「為什麼改了這個設定之後角色會變成這樣」的人，用來理解酒館設定與模型輸出之間的關係。",
    ],
    suitableFor: "想深入理解 Prompt、上下文與 AI RP 運作邏輯，而不只是學習按鈕操作的人。",
    positioning: "AI RP 原理＋提示詞理解",
  },
  {
    id: "sillytavern-beginner-notion",
    category: "sillytavern",
    title: "SillyTavern 酒館新手向基礎教學",
    comparisonLabel: "SillyTavern 酒館新手向基礎教學",
    url: "https://cooperative-witness-d1f.notion.site/SillyTavern-32642e22bd15806285fff98e8b4e5880",
    description: [
      "這是一套以繁體中文新手為主要對象的 SillyTavern 入門操作教學，從酒館安裝、API Key 申請、第一次連線與聊天開始，再逐步帶使用者認識 SillyTavern 的主要功能。",
      "安裝部分同時介紹本地酒館與 Railway、GCP 等雲端部署方式，也詳細比較本地與雲端的適用情境、資料保存、跨裝置使用與技術門檻。基本操作則包含介面、角色卡、玩家設定、世界書、聊天摘要、背景與介面美化等功能。",
      "進階內容還會延伸到本地伺服器、Regex 與快速回覆（Quick Reply／QR），並整理 SillyTavern 官方及繁體中文 AI RP 社群資源。整體學習順序明確，很適合作為第一次接觸酒館時的入門指南。",
    ],
    suitableFor: "完全沒有 SillyTavern 經驗，希望從安裝開始一步一步學會基本操作的人。",
    positioning: "繁中酒館新手入門",
  },
  {
    id: "feishu-sillytavern-wiki",
    category: "sillytavern",
    title: "飛書文件",
    comparisonLabel: "飛書文件",
    url: "https://sqivg8d05rm.feishu.cn/wiki/QKkYwUsGAivp4ukhvBRcYlf6nCd",
    description: [
      "這是一份以飛書 Wiki 形式整理的 SillyTavern／AI RP 教學資源。飛書的分層式文件結構適合整理大量章節，因此可以作為平常查閱酒館功能、設定與相關知識的參考資料。",
    ],
    suitableFor: "已有該文件存取權限、希望透過 Wiki 形式查閱 SillyTavern 相關資料的使用者。",
    positioning: "Wiki 型酒館資料",
  },
  {
    id: "opizontas-wiki",
    category: "sillytavern",
    title: "旅途 Wiki",
    comparisonLabel: "旅途 Wiki",
    url: "https://wiki.opizontas.org/",
    description: [
      "旅途 Wiki 是一套內容範圍非常完整的 AI RP 與 SillyTavern 百科型知識庫。從安裝與部署、API、酒館基本操作，到大型語言模型、提示詞、角色卡製作與各種進階工具，都有相對完整的章節可以查閱。",
      "酒館部分涵蓋預設、API、世界書、使用者角色、角色卡、快速回覆與 Regex 等核心功能，也會進一步解釋像世界書觸發方式、插入位置、Regex 查找與替換等較細部的機制。",
      "它最大的特色是資訊範圍廣、分類細，很適合不一定從頭讀到尾，而是在使用 SillyTavern 遇到特定概念或設定時直接查找。",
    ],
    suitableFor: "已經開始使用 SillyTavern，希望有一套完整 Wiki 可以隨時查詢功能與進階概念的人。",
    positioning: "完整百科型知識庫",
  },
  {
    id: "laopobao-tutorial",
    category: "sillytavern",
    title: "老婆宝的教程",
    comparisonLabel: "老婆宝的教程",
    url: "https://doc.laopobao.online/",
    description: [
      "老婆宝的教程是一套以手把手圖文操作為特色的 SillyTavern 教學站，定位非常偏向新手友善，許多操作都有搭配圖片與具體步驟，讓沒有太多技術背景的使用者也能照著完成。",
      "內容涵蓋 Windows、Android、Mac、VPS 等不同環境的安裝部署，以及 API、酒館設定、預設、Regex、介面美化、角色卡、世界書、玩家角色、快速回覆、插件與疑難排解等大量主題。",
      "另外也包含 Docker、Cloudflare、SSL 等較偏部署與伺服器管理的內容，因此從第一次安裝到之後遇到進階設定問題，都有相對應的教學可以查找。",
    ],
    suitableFor: "喜歡照圖一步一步操作，或遇到酒館功能時希望直接找到具體操作教學的人。",
    positioning: "手把手圖文操作教學",
  },
] satisfies readonly ResourceItem[];
