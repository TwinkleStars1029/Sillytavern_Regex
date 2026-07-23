import type { Metadata } from "next";
import Link from "@/components/common/BaseLink";
import { StageLessons, type LessonGuide, type LessonSummary } from "@/components/lesson/StageLessons";
import { getExercisesForLesson } from "@/lib/content/exercises";
import { getLessonSummaries } from "@/lib/content/loader";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata("15 課學習導覽", "從抓得到、抓得準到組得起來，找到適合你的 SillyTavern Regex 學習起點。", "/learn");
const stageInfo = {
  beginner: ["第一階段 · 先讓規則抓得到", "從普通搜尋一路走到完整的 SillyTavern 規則。先求能動，再求漂亮。"],
  intermediate: ["第二階段 · 再讓規則抓得準", "AI 輸出一換行、多一段或少一個標籤，規則就開始演《迷宮飯》。這一階段專門處理邊界。"],
  applied: ["第三階段 · 最後把系統組起來", "把前十課的零件放回真實輸出，分清資料、畫面、互動與測試責任。"],
} as const;

const lessonGuides: Record<string, LessonGuide> = {
  "lesson-01": { question: "你看到 Regex 像一串咒語，不知道它到底在做什麼。", core: "Regex 其實就是一個比較會認圖案的文字搜尋器而已。", outcome: "用最普通的文字完成第一次 Find 與 Replace。" },
  "lesson-02": { question: "你明明要找一個句點，Regex 卻把它當成指令。", core: "同一個符號可以是文字，也可以是 Regex 語法；反斜線負責說清楚身分。", outcome: "正確尋找句點、中括號與其他特殊符號。" },
  "lesson-03": { question: "AI 每次寫的內容長度都不同，固定文字搜尋已經不夠用。", core: "`.` 決定一格可以放什麼，`*`、`+` 決定這一格可以重複幾次。", outcome: "抓出長度不固定的內容，並分清可以為空與至少一字。" },
  "lesson-04": { question: "你抓到了內容，卻不知道怎麼把原文放進新的格式。", core: "括號像替文字貼上號碼牌，Replace 再用 `$1`、`$2` 把它們叫回來。", outcome: "保存、重排並替換捕捉到的內容。" },
  "lesson-05": { question: "Pattern 會寫了，但放進 SillyTavern 還是不知道每個欄位要填什麼。", core: "一條完整規則是 Find、Replace、Flags、Affects 與 Ephemerality 一起合作。", outcome: "在 Test Mode 建立並檢查第一條完整規則。" },
  "lesson-06": { question: "一則回覆有兩個區塊，你的規則一口氣從第一個開頭吃到最後一個結尾。", core: "貪婪會盡量多拿，非貪婪會先在最近的合法終點停下。", outcome: "避免規則把相鄰區塊一起吞掉。" },
  "lesson-07": { question: "story、content 或可有可無的欄位，難道每種格式都要重寫一條？", core: "分組、`A|B` 與 `?` 讓一條規則表達有限而明確的變化。", outcome: "合併相近格式，同時維持可讀的匹配邊界。" },
  "lesson-08": { question: "單行測試明明成功，AI 內容一換行就完全抓不到。", core: "跨行內容與標籤內側空白要分開處理；`[\\s\\S]` 與 `\\s*` 各有自己的工作。", outcome: "可靠匹配多行正文與不固定空白。" },
  "lesson-09": { question: "你想把某段內容刪到正文前，但正文標籤本身必須留下。", core: "Lookahead 只站在門口確認下一段是誰，不會把那扇門一起搬走。", outcome: "用停止點控制邊界，並知道何時不該依賴 Lookbehind。" },
  "lesson-10": { question: "Pattern 完全沒改，加一個字母後，匹配結果卻像換了一條規則。", core: "Pattern 決定找什麼；`g`、`i`、`m`、`s` 決定用什麼工作模式去找。", outcome: "依需求選擇 flags，不再把全域、跨行與逐行混在一起。" },
  "lesson-11": { question: "你想隱藏 AI 思考，但不確定它來自回覆文字還是獨立 reasoning 欄位。", core: "先辨認資料來源，再決定只改畫面，還是連送給模型的內容一起改。", outcome: "安全處理完整 thinking 與有明確停止點的 fallback。" },
  "lesson-12": { question: "正文標籤抓到了，但 story 開頭可能莫名其妙接到 content 結尾。", core: "反向引用讓開尾標籤對暗號；名字不同，就不要假裝它們是一組。", outcome: "把 story/content 穩定渲染成正文卡。" },
  "lesson-13": { question: "UpdateVariable 只輸出一半，畫面卻仍把它包成看似成功的卡片。", core: "先驗證必要子區塊，再渲染；不完整資料留下來，才看得見問題。", outcome: "區分正式成功卡與只供觀察的除錯包裝。" },
  "lesson-14": { question: "把 choice 變成 button 以後，看起來能按，結果它其實什麼也不會做。", core: "輸出契約給資料、Regex 改外觀、互動程式負責行為。三層不能混成一鍋。", outcome: "安全呈現 choice，並清楚界定真正互動由誰執行。" },
  "lesson-15": { question: "每條規則單獨都成功，放在一起卻開始互相拆台。", core: "順序不是背答案；要從完整與 fallback、內層與外層的相依關係推導。", outcome: "設計四類輸出協議，並用測試矩陣與冪等性完成驗收。" },
};

export default function LearnIndex() {
  const summaries = getLessonSummaries();
  return <main className="standard-page"><header className="page-hero course-guide-hero"><p className="eyebrow">15 Lessons · One Learning Path</p><h1>課程總覽：先別急著背 Regex，我們先看你想解決什麼</h1><p>好，各位同學大家好啊。你可能會想說，十五課是不是要背十五套語法？沒有。這門課其實只走三步：先讓規則抓得到，再讓它抓得準，最後把規則組成一套不會互相拆台的系統。</p><blockquote className="course-punchline">一言以蔽之：Regex 不是咒語。它只是把「我要哪一段文字」說清楚而已。</blockquote></header><section className="course-introduction"><div><p className="eyebrow">開始之前 · 00</p><h2>第一次來？先花幾分鐘看前言</h2><p>前言不教語法。它先回答一個更重要的問題：Regex 在 SillyTavern 裡到底可以幫你做什麼，又有哪些事不是它負責的。</p></div><Link className="button primary" href="/learn/introduction">閱讀前言 →</Link></section><section className="course-route" aria-labelledby="route-title"><div className="section-heading"><div><p className="eyebrow">Roadmap</p><h2 id="route-title">不知道從哪開始？看你現在卡在哪裡</h2></div></div><div className="stage-grid"><article><span>01</span><h3>完全沒寫過</h3><p>從第 1 課開始。你不需要先會程式，也不用先背符號。第一課真的就是搜尋文字而已。</p><Link href="/learn/regex-as-text-detector">從第 1 課開始 →</Link></article><article><span>06</span><h3>會寫，但常常抓過頭</h3><p>從第 6 課開始。這一段專門處理多段、跨行、停止點和 flags，也就是「測試成功，實戰爆炸」的那些問題。</p><Link href="/learn/greedy-and-lazy">從第 6 課開始 →</Link></article><article><span>11</span><h3>想直接整理酒館輸出</h3><p>如果前十課觀念已經熟，可以從第 11 課開始。但遇到看不懂的符號，回前面補課就好，不需要假裝自己全部記得。</p><Link href="/learn/hide-thinking-blocks">從第 11 課開始 →</Link></article></div></section>{Object.entries(stageInfo).map(([stage, [title, description]]) => <StageLessons key={stage} title={title} description={description} lessons={summaries.filter((item) => item.lesson.stage === stage).map((item): LessonSummary => ({ ...item.lesson, readingMinutes: item.readingMinutes, exerciseCount: getExercisesForLesson(item.lesson.id).length, guide: lessonGuides[item.lesson.id] }))} />)}<section className="course-ending"><h2>所以，真的要照順序上嗎？</h2><p>如果你是第一次學，照順序最省力。因為每一課都在處理上一課開始不夠用的地方。比如說固定文字不夠，才需要量詞；量詞開始抓過頭，才需要非貪婪；單條規則會寫了，最後才談輸出協議。</p><p>如果你只是來修一條壞掉的規則，也可以直接跳課。先把眼前的問題解掉，再回頭補原理。學習不是 RPG 主線任務，沒有走到指定村莊就不讓你開下一張地圖。</p><p><strong>你只要記得一件事：</strong>看不懂時往前找原因，規則互撞時往後看系統。就這樣子。</p></section></main>;
}
