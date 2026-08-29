import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const outputDir = join(process.cwd(), "dist", "client");
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "/SillytavernRegex";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://estherairp.github.io/SillytavernRegex";
const requiredFiles = [
  "index.html",
  "learn/regex-as-text-detector/index.html",
  "examples/hide-thinking-block/index.html",
  "404.html",
];

for (const relativePath of requiredFiles) {
  if (!existsSync(join(outputDir, relativePath))) {
    throw new Error(`Missing GitHub Pages output: ${relativePath}`);
  }
}

function collectFiles(directory) {
  return readdirSync(directory).flatMap((name) => {
    const filePath = join(directory, name);
    return statSync(filePath).isDirectory() ? collectFiles(filePath) : [filePath];
  });
}

const renderedFiles = collectFiles(outputDir).filter((filePath) => /\.(?:html|rsc)$/.test(filePath));
const rootAssetPattern = /(?:href=|src=|import\()["']\/assets\//;

for (const filePath of renderedFiles) {
  const content = readFileSync(filePath, "utf8");
  if (rootAssetPattern.test(content)) {
    throw new Error(`Root-relative asset would break the project site: ${filePath}`);
  }
}

const homepage = readFileSync(join(outputDir, "index.html"), "utf8");
const expectations = [
  `${basePath}/assets/`,
  `href="${basePath}/learn"`,
  `href="${siteUrl}/site.webmanifest"`,
  `rel="canonical" href="${siteUrl}"`,
  `property="og:url" content="${siteUrl}"`,
];

for (const expected of expectations) {
  if (!homepage.includes(expected)) {
    throw new Error(`Homepage is missing GitHub Pages reference: ${expected}`);
  }
}

console.log(`GitHub Pages audit passed for ${renderedFiles.length} rendered files.`);
