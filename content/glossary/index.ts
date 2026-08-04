import type { GlossaryItem } from "../../lib/library/types.ts";
const g=(id:string,term:string,aliases:string[],definition:string,syntax:string,lessonIds:string[],exampleSlugs:string[]=[]):GlossaryItem=>({id,term,aliases,definition,syntax,lessonIds,exampleSlugs,status:"published"});
export const glossaryItems:GlossaryItem[]=[
 g("gl-pattern","Pattern",["模式","Find Regex"],"描述要找哪些文字的規則。","<story>[\\s\\S]*?</story>",["lesson-01"],["render-story-card"]),
 g("gl-flags","Flags",["旗標","g i m s"],"放在 Regex 後方、調整匹配方式的字母。","/pattern/gim",["lesson-10"]),
 g("gl-capture","捕捉組",["Capture Group","括號分組","捕捉分組"],"用括號保存匹配片段，Replace 可用 $1、$2 放回。","(內容)",["lesson-04"],["split-analysis-jsonpatch"]),
 g("gl-backreference","反向引用",["Backreference","\\1"],"在 Pattern 內再次要求與前一捕捉組相同的文字。","<(story|content)>…</\\1>",["lesson-07"],["parse-story-or-content"]),
 g("gl-greedy","貪婪",["Greedy","貪婪量詞"],"量詞預設盡量匹配更多內容，可能跨過多個尾標籤。","*",["lesson-06"]),
 g("gl-lazy","非貪婪",["Lazy","懶惰量詞"],"在量詞後加 ?，讓匹配停在最近可行的位置。","*?",["lesson-06"],["hide-thinking-block"]),
 g("gl-lookahead","Lookahead",["正向先行斷言","前瞻"],"檢查後方條件但不把條件吃進匹配。","(?=<content>)",["lesson-09"],["reasoning-stop-before-content"]),
 g("gl-lookbehind","Lookbehind",["後顧","後行斷言"],"檢查匹配前方條件的零寬斷言；較舊瀏覽器可能不支援。","(?<=前文)",["lesson-09"]),
 g("gl-alternation","Alternation",["或","選擇"],"用 | 表示多個可接受分支，通常搭配群組。","(?:story|content)",["lesson-07"],["parse-story-or-content"]),
 g("gl-affects","Affects",["作用對象","AI Response","AI Output"],"SillyTavern Regex script 要套用到哪一種文字來源；舊版或部分翻譯可能把 AI Response 稱為 AI Output。","AI Response / User Input / Reasoning",["lesson-05","lesson-11"]),
 g("gl-ephemerality","Ephemerality",["暫時性","Alter Chat Display"],"決定替換只影響顯示、送出提示，或永久改動內容。","Alter Chat Display / Alter Outgoing Prompt",["lesson-05","lesson-11"]),
 g("gl-global","Global script",["全域規則","Global"],"適用所有角色、保存在整體設定的 Regex script。","Global",["lesson-05"]),
 g("gl-scoped","Scoped script",["角色規則","Scoped"],"只跟目前角色卡一起使用的 Regex script。","Scoped",["lesson-05"]),
 g("gl-jsonpatch","JSONPatch",["JSON Patch","變數更新"],"教材中的結構化更新文字；本站只切分與展示，不執行資料修改。","<JSONPatch>…</JSONPatch>",["lesson-13"],["split-analysis-jsonpatch"]),
 g("gl-stscript","STscript",["slash command","Quick Reply"],"SillyTavern 的腳本語言；Regex 可整理選項資料與外觀，但不會自己執行命令或點擊事件。","/regex name=scriptName",["lesson-14"],["choice-to-button"]),
];
