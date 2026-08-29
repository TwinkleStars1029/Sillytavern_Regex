import { access, readdir, readFile, stat } from "node:fs/promises";
import { constants } from "node:fs";
import sharp from "sharp";
import { worldInfoCaptureProfile, worldInfoInterfacePanels } from "../content/sillytavern/world-info-interface-guide.ts";
import { isSetupScreenshotBlock } from "../lib/content/setup-screenshot.ts";
import { parseWorldInfoInterfacePanel } from "../lib/content/world-info-interface-panel.ts";

const appendixPath = "content/course/附錄-在SillyTavern設定世界書.md";
const lessonFiles = new Map([
  ["lesson-16", "content/course/ch16.md"],
  ["lesson-17", "content/course/ch17.md"],
  ["lesson-18", "content/course/ch18.md"],
  ["lesson-19", "content/course/ch19.md"],
  ["lesson-20", "content/course/ch20.md"],
]);
const routeFiles = ["app/sillytavern/page.tsx", "app/sillytavern/regex/page.tsx", "app/sillytavern/world-info/page.tsx"];
const [appendix, ...routeSources] = await Promise.all([appendixPath, ...routeFiles].map((file) => readFile(file, "utf8")));
const lessonSources = new Map(await Promise.all([...lessonFiles].map(async ([id, file]) => [id, await readFile(file, "utf8")] as const)));
const errors: string[] = [];
const fail = (message: string) => errors.push(message);
const ids = new Set<string>();
const numbers = new Set<string>();
const assetPaths = new Set<string>();
const imageBudget = 400 * 1024;
const totalImageBudget = 1_200 * 1024;
let totalImageBytes = 0;

if (worldInfoCaptureProfile.version !== "1.18.0" || worldInfoCaptureProfile.commit !== "51ad27f") {
  fail("capture profile must identify the verified SillyTavern 1.18.0 / 51ad27f target");
}
if (!worldInfoCaptureProfile.interfaceLanguage.trim() || !worldInfoCaptureProfile.theme.trim() || !worldInfoCaptureProfile.verifiedAt.trim()) {
  fail("capture profile is missing language, theme or verification date");
}

for (const panel of worldInfoInterfacePanels) {
  if (ids.has(panel.id)) fail(`duplicate panel id: ${panel.id}`);
  if (numbers.has(panel.number)) fail(`duplicate panel number: ${panel.number}`);
  ids.add(panel.id);
  numbers.add(panel.number);
  if (!panel.title.trim() || !panel.outcome.trim()) fail(`${panel.id}: missing title or outcome`);
  if (!panel.lessons.length || panel.lessons.some((lesson) => !lessonFiles.has(lesson))) fail(`${panel.id}: invalid lesson ownership`);
  if (panel.callouts.length < 4 || panel.callouts.some((callout) => !callout.label.trim() || !callout.description.trim())) fail(`${panel.id}: invalid callouts`);
  if (!isSetupScreenshotBlock(panel.screenshot)) fail(`${panel.id}: invalid screenshot metadata`);
  else assetPaths.add(panel.screenshot.src);
}

if (worldInfoInterfacePanels.length !== 5) fail(`expected 5 World Info interface panels, found ${worldInfoInterfacePanels.length}`);

const guideBlocks = appendix.match(/```world-info-ui-guide\b/g)?.length ?? 0;
if (guideBlocks !== 1) fail(`expected exactly 1 world-info-ui-guide block, found ${guideBlocks}`);

const panelBlock = /```world-info-ui-panel\s*\r?\n([\s\S]*?)\r?\n```/g;
const expectedByLesson = new Map([
  ["lesson-16", ["world-info-overview", "world-info-entry-overview"]],
  ["lesson-17", ["world-info-entry-overview"]],
  ["lesson-18", ["world-info-entry-overview"]],
  ["lesson-19", ["world-info-activation-settings", "world-info-matching-sources"]],
  ["lesson-20", ["world-info-activation-settings", "world-info-content-recursion"]],
]);

for (const [lessonId, source] of lessonSources) {
  const actual: string[] = [];
  for (const match of source.matchAll(panelBlock)) {
    const panel = parseWorldInfoInterfacePanel(match[1]);
    if (!panel) fail(`${lessonId}: unknown or invalid world-info-ui-panel block: ${match[1].trim()}`);
    else {
      actual.push(panel.id);
      if (!panel.lessons.includes(lessonId)) fail(`${lessonId}: panel ${panel.id} does not declare this lesson owner`);
    }
  }
  const expected = expectedByLesson.get(lessonId) ?? [];
  if (JSON.stringify(actual) !== JSON.stringify(expected)) fail(`${lessonId}: expected panels ${expected.join(", ")}, found ${actual.join(", ")}`);
  if (!source.includes("/sillytavern/world-info")) fail(`${lessonId}: missing link to the complete World Info setup guide`);
}

const guideText = `${appendix}\n${routeSources.join("\n")}\n${JSON.stringify(worldInfoInterfacePanels)}`;
const requiredLabels = [
  "世界資訊(World Info)",
  "主要關鍵字(Primary Keywords)",
  "選填過濾器(Optional Filter)",
  "掃描深度(Scan Depth)",
  "包含名稱(Include Names)",
  "遞迴掃描(Recursive Scan)",
  "防止進一步遞迴(Prevent further recursion)",
  "額外匹配來源(Additional matching sources)",
  "上下文百分比(Context %)",
  "預算上限(Budget Cap)",
] as const;
for (const label of requiredLabels) if (!guideText.includes(label)) fail(`missing verified UI label: ${label}`);

for (const panel of worldInfoInterfacePanels) {
  const imagePath = `public${panel.screenshot.src}`;
  try {
    await access(imagePath, constants.R_OK);
    const [file, metadata] = await Promise.all([stat(imagePath), sharp(imagePath).metadata()]);
    totalImageBytes += file.size;
    if (file.size > imageBudget) fail(`${panel.id}: image exceeds 400 KB (${file.size} bytes)`);
    if (metadata.format !== "webp") fail(`${panel.id}: image is not WebP`);
    if (metadata.width !== panel.screenshot.width || metadata.height !== panel.screenshot.height) {
      fail(`${panel.id}: manifest is ${panel.screenshot.width}x${panel.screenshot.height}, image is ${metadata.width}x${metadata.height}`);
    }
  } catch {
    fail(`missing or unreadable referenced image: ${imagePath}`);
  }
}

if (totalImageBytes > totalImageBudget) fail(`World Info images exceed 1.2 MB (${totalImageBytes} bytes)`);

for (const file of (await readdir("public/images/sillytavern")).filter((name) => name.includes("-world-info-") && name.endsWith(".webp"))) {
  const src = `/images/sillytavern/${file}`;
  if (!assetPaths.has(src)) fail(`unreferenced World Info image: public${src}`);
}

for (const sourceNumber of [5, 6, 7, 8, 9]) {
  const sourcePath = `assets/source/sillytavern/${sourceNumber}.png`;
  try {
    const metadata = await sharp(sourcePath).metadata();
    if (metadata.width !== 1_600 || metadata.height !== 1_000) fail(`${sourcePath}: expected 1600x1000 source capture`);
  } catch {
    fail(`missing source capture: ${sourcePath}`);
  }
}

for (const route of ["/sillytavern/regex", "/sillytavern/world-info"]) {
  if (!routeSources.join("\n").includes(route)) fail(`setup routes do not cross-link ${route}`);
}

if (errors.length) {
  console.error(`World Info guide validation failed (${errors.length})\n${errors.map((error) => `- ${error}`).join("\n")}`);
  process.exitCode = 1;
} else {
  console.log(`World Info guide validation passed: ${worldInfoInterfacePanels.length} panels, ${assetPaths.size} WebP assets (${totalImageBytes} bytes), lessons 16-20 linked, SillyTavern ${worldInfoCaptureProfile.version}.`);
}
