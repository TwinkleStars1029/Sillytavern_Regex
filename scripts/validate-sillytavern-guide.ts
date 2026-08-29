import { access, readdir, readFile, stat } from "node:fs/promises";
import { constants } from "node:fs";
import sharp from "sharp";
import { sillyTavernCaptureProfile, sillyTavernInterfacePanels, sillyTavernTestModeScreenshot } from "../content/sillytavern/interface-guide.ts";
import { isSetupScreenshotBlock, parseSetupScreenshotBlock } from "../lib/content/setup-screenshot.ts";

const appendixPath = "content/course/附錄-在SillyTavern掛上規則.md";
const appendix = await readFile(appendixPath, "utf8");
const errors: string[] = [];
const fail = (message: string) => errors.push(message);
const ids = new Set<string>();
const numbers = new Set<string>();
const referencedAssets = new Set<string>();
const imageBudget = 400 * 1024;
const totalImageBudget = 1_600 * 1024;
let totalImageBytes = 0;
const page = await readFile("app/sillytavern/page.tsx", "utf8");
const guideText = `${appendix}\n${page}\n${JSON.stringify(sillyTavernInterfacePanels)}\n${JSON.stringify(sillyTavernTestModeScreenshot)}`;
const requiredUiLabels = [
  "擴充功能(Extensions)",
  "正規表示式(Regex)",
  "全域腳本(Global scripts)",
  "預設腳本(Preset scripts)",
  "區域腳本(Scoped scripts)",
  "正規表示式預設組(Regex Presets)",
  "腳本名稱(Name)",
  "尋找正規表示式(Find Regex)",
  "取代為(Replace With)",
  "影響條目(Affects)",
  "暫時性(Ephemerality)",
  "測試模式(Test Mode)",
  "輸入(Input)",
  "輸出(Output)",
  "AI 輸出(AI Response)",
  "使用者輸入(User Input)",
  "斜線命令(Slash Commands)",
  "世界資訊(World Info)",
  "推理(Reasoning)",
  "僅修改聊天顯示(Alter Chat Display)",
  "僅修改系統提示詞(Alter Outgoing Prompt)",
  "最小深度(Min Depth)",
  "最大深度(Max Depth)",
  "編輯時執行(Run On Edit)",
  "停用(Disabled)",
  "修剪掉(Trim Out)",
  "巨集替換模式(Macros in Find Regex)",
  "不替換（純文字匹配）(Don't Substitute)",
] as const;
const obsoleteUiFormats = [
  "擴充功能／Extensions",
  "正規表示式／Regex",
  "尋找正規表示式／Find Regex",
  "取代為／Replace With",
  "影響條目／Affects",
  "暫時性／Ephemerality",
  "測試模式／Test Mode",
  "Extensions（擴充功能）",
  "Name（腳本名稱）",
  "Find Regex（尋找正規表示式）",
  "Replace With（取代為）",
  "## Affects",
  "## Ephemerality",
  "## Global、Preset 與 Scoped",
] as const;

for (const label of requiredUiLabels) if (!guideText.includes(label)) fail(`missing Chinese-first UI label: ${label}`);
for (const format of obsoleteUiFormats) if (guideText.includes(format)) fail(`obsolete UI label format remains: ${format}`);

if (!sillyTavernCaptureProfile.version && !sillyTavernCaptureProfile.versionNote.trim()) {
  fail("capture profile needs a version or an explicit reason why it is unknown");
}
if (!sillyTavernCaptureProfile.interfaceLanguage.trim() || !sillyTavernCaptureProfile.theme.trim()) {
  fail("capture profile is missing interface language or theme");
}

for (const panel of sillyTavernInterfacePanels) {
  if (ids.has(panel.id)) fail(`duplicate panel id: ${panel.id}`);
  if (numbers.has(panel.number)) fail(`duplicate panel number: ${panel.number}`);
  ids.add(panel.id);
  numbers.add(panel.number);
  if (!panel.title.trim() || !panel.outcome.trim()) fail(`${panel.id}: missing title or outcome`);
  if (!panel.callouts.length || panel.callouts.some((callout) => !callout.label.trim() || !callout.description.trim())) fail(`${panel.id}: invalid callouts`);
  if (!isSetupScreenshotBlock(panel.screenshot)) fail(`${panel.id}: invalid screenshot metadata`);
  else referencedAssets.add(panel.screenshot.src);
}

if (sillyTavernInterfacePanels.length !== 3) fail(`expected 3 interface panels, found ${sillyTavernInterfacePanels.length}`);
if (!isSetupScreenshotBlock(sillyTavernTestModeScreenshot)) fail("invalid Test Mode screenshot metadata");
else referencedAssets.add(sillyTavernTestModeScreenshot.src);

const guideBlocks = appendix.match(/```sillytavern-ui-guide\b/g)?.length ?? 0;
if (guideBlocks !== 1) fail(`expected exactly 1 sillytavern-ui-guide block, found ${guideBlocks}`);

const screenshotBlock = /```sillytavern-shot\s*\r?\n([\s\S]*?)\r?\n```/g;
let screenshotBlocks = 0;
for (const match of appendix.matchAll(screenshotBlock)) {
  screenshotBlocks += 1;
  const screenshot = parseSetupScreenshotBlock(match[1]);
  if (!screenshot) fail("invalid sillytavern-shot block in appendix");
  else {
    referencedAssets.add(screenshot.src);
    if (JSON.stringify(screenshot) !== JSON.stringify(sillyTavernTestModeScreenshot)) {
      fail("Test Mode screenshot block does not match the manifest");
    }
  }
}
if (screenshotBlocks !== 1) fail(`expected exactly 1 sillytavern-shot block, found ${screenshotBlocks}`);

const screenshots = [
  ...sillyTavernInterfacePanels.map((panel) => ({ id: panel.id, screenshot: panel.screenshot })),
  { id: "test-mode", screenshot: sillyTavernTestModeScreenshot },
];

for (const item of screenshots) {
  const imagePath = `public${item.screenshot.src}`;
  try {
    await access(imagePath, constants.R_OK);
    const [file, metadata] = await Promise.all([stat(imagePath), sharp(imagePath).metadata()]);
    totalImageBytes += file.size;
    if (file.size > imageBudget) fail(`${item.id}: image exceeds 400 KB (${file.size} bytes)`);
    if (metadata.format !== "webp") fail(`${item.id}: image is not WebP`);
    if (metadata.width !== item.screenshot.width || metadata.height !== item.screenshot.height) {
      fail(`${item.id}: manifest is ${item.screenshot.width}x${item.screenshot.height}, image is ${metadata.width}x${metadata.height}`);
    }
  } catch {
    fail(`missing or unreadable referenced image: ${imagePath}`);
  }
}

if (totalImageBytes > totalImageBudget) fail(`interface images exceed 1.6 MB (${totalImageBytes} bytes)`);

try {
  const files = await readdir("public/images/sillytavern");
  for (const file of files.filter((name) => name.endsWith(".webp"))) {
    if (file.includes("-world-info-")) continue;
    const src = `/images/sillytavern/${file}`;
    if (!referencedAssets.has(src)) fail(`unreferenced SillyTavern image: public${src}`);
  }
} catch (error) {
  if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
}

if (errors.length) {
  console.error(`SillyTavern guide validation failed (${errors.length})\n${errors.map((error) => `- ${error}`).join("\n")}`);
  process.exitCode = 1;
} else {
  console.log(`SillyTavern guide validation passed: ${sillyTavernInterfacePanels.length} interface panels, ${referencedAssets.size} WebP assets (${totalImageBytes} bytes), SillyTavern ${sillyTavernCaptureProfile.version}, integration ${guideBlocks === 1 ? "active" : "pending"}.`);
}
