export type ReleaseStatus = "draft" | "published";

export type Release = {
  readonly version: string;
  readonly date: string;
  readonly title: string;
  readonly summary: string;
  readonly highlights: readonly string[];
  readonly notice?: string;
  readonly status: ReleaseStatus;
};

export const releases = [
  {
    version: "1.1.0",
    date: "2026-08-29",
    title: "世界書課程與設定指南",
    summary:
      "新增第 16 到 20 課世界書索引教材，並補上可對照操作的 SillyTavern 設定指南。",
    highlights: [
      "課程擴充至 20 課，新增世界書索引與知識觸發篇。",
      "新增世界書完整設定指南與 5 張繁體中文介面圖。",
      "將 SillyTavern 設定入口分為 Regex Extension 與世界書兩條操作路線。",
      "Regex 與世界書設定指南加入響應式本頁章節導覽。",
      "補上世界書案例、速查、練習與內容驗證。",
    ],
    status: "published",
  },
  {
    version: "1.0.0",
    date: "2026-07-14",
    title: "Regex Tavern 正式上線",
    summary:
      "發布完整繁體中文 Regex 教材、互動題庫、安全預覽與 SillyTavern 非官方設定指南。",
    highlights: [
      "發布 15 課 Regex 教材與 77 題互動題庫。",
      "加入安全 Worker Playground、HTML sandbox 預覽、練習中心與三階段挑戰。",
      "建立速查模板、教材案例、術語與 SillyTavern 非官方設定指南。",
      "建立內容、題庫、安全、效能、SEO 與 localStorage migration 品質閘門。",
    ],
    notice: "發布前仍須完成 OG 社群圖、實際瀏覽器與裝置 QA，以及正式 URL smoke test。",
    status: "published",
  },
] satisfies readonly Release[];

export function getPublishedReleases(source: readonly Release[] = releases): Release[] {
  return source
    .filter((release) => release.status === "published")
    .sort((left, right) => {
      const dateOrder = right.date.localeCompare(left.date);
      return dateOrder === 0 ? compareVersion(right.version, left.version) : dateOrder;
    });
}

export function getLatestRelease(source: readonly Release[] = releases): Release {
  const [latest] = getPublishedReleases(source);

  if (!latest) {
    throw new Error("至少需要一筆已發布的版本資料。");
  }

  return latest;
}

export function releaseAnchor(version: string): string {
  const normalized = version
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return `v${normalized}`;
}

export function formatReleaseDate(date: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);

  if (!match) {
    return date;
  }

  const [, year, month, day] = match;
  return `${year}.${month}.${day}`;
}

function compareVersion(left: string, right: string): number {
  const leftParts = left.split(".").map((part) => Number.parseInt(part, 10) || 0);
  const rightParts = right.split(".").map((part) => Number.parseInt(part, 10) || 0);
  const maxLength = Math.max(leftParts.length, rightParts.length);

  for (let index = 0; index < maxLength; index += 1) {
    const diff = (leftParts[index] ?? 0) - (rightParts[index] ?? 0);

    if (diff !== 0) {
      return diff;
    }
  }

  return 0;
}
