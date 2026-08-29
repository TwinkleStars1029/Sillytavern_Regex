import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { glossaryGapCandidates, glossaryGapPriorities, type GlossaryGapCandidate } from "../content/glossary/phase-2-candidates.ts";
import { glossaryItems } from "../content/glossary/index.ts";
import { glossaryAuditDocuments } from "../lib/content/glossary-audit-documents.ts";
import { scanLessonGlossaryCandidates, type GlossaryCandidate } from "../lib/content/glossary-audit.ts";
import { normalizeGlossaryName } from "../lib/content/glossary-lookup.ts";
import { glossaryCategories, type GlossaryCategory } from "../lib/library/types.ts";

interface CliOptions {
  category?: GlossaryCategory;
  priority?: GlossaryGapCandidate["priority"];
  format: "text" | "json" | "markdown";
  help: boolean;
}

interface GapSummary {
  candidate: GlossaryGapCandidate;
  status: "published" | "unpublished";
  occurrenceCount: number;
  documentCount: number;
  occurrences: GlossaryCandidate[];
}

const usage = `Usage: npm run audit:glossary:gaps -- [options]

Options:
  --category <id>            Only report one glossary category
  --priority <high|medium|low>
  --format <text|json|markdown>  Output format (default: text)
  --help                     Show this help

The Phase 2 audit scans 20 lessons, the course introduction and the SillyTavern appendix.
It is read-only and never adds glossary entries or Markdown markers.`;

function parseOptions(args: string[]): CliOptions {
  const options: CliOptions = { format: "text", help: false };
  for (let index = 0; index < args.length; index++) {
    const argument = args[index];
    if (argument === "--help" || argument === "-h") options.help = true;
    else if (argument === "--category" || argument === "--priority" || argument === "--format") {
      const value = args[++index];
      if (!value || value.startsWith("--")) throw new Error(`${argument} requires a value`);
      if (argument === "--category") {
        if (!glossaryCategories.some((category) => category.id === value)) throw new Error(`unsupported category: ${value}`);
        options.category = value as GlossaryCategory;
      } else if (argument === "--priority") {
        if (!glossaryGapPriorities.includes(value as GlossaryGapCandidate["priority"])) throw new Error(`unsupported priority: ${value}`);
        options.priority = value as GlossaryGapCandidate["priority"];
      } else if (value === "text" || value === "json" || value === "markdown") options.format = value;
      else throw new Error(`unsupported format: ${value}`);
    } else throw new Error(`unknown option: ${argument}`);
  }
  return options;
}

function validateCandidateNames(candidates: GlossaryGapCandidate[]): void {
  const publishedNames = new Map<string, string>();
  for (const item of glossaryItems.filter((entry) => entry.status === "published")) {
    for (const name of [item.termEn, item.termZh, ...item.aliases]) publishedNames.set(normalizeGlossaryName(name), item.id);
  }
  const candidateNames = new Map<string, string>();
  for (const candidate of candidates) {
    for (const name of [candidate.termEn, candidate.termZh, ...candidate.aliases]) {
      const normalized = normalizeGlossaryName(name);
      const publishedId = publishedNames.get(normalized);
      if (publishedId && publishedId !== candidate.id) throw new Error(`${candidate.id}: candidate name ${name} is already covered by ${publishedId}`);
      const candidateId = candidateNames.get(normalized);
      if (candidateId && candidateId !== candidate.id) throw new Error(`${candidate.id}: candidate name ${name} collides with ${candidateId}`);
      candidateNames.set(normalized, candidate.id);
    }
  }
}

function summarize(candidates: GlossaryGapCandidate[], occurrences: GlossaryCandidate[]): GapSummary[] {
  const publishedIds = new Set(glossaryItems.filter((item) => item.status === "published").map((item) => item.id));
  return candidates.map((candidate) => {
    const matches = occurrences.filter((occurrence) => occurrence.glossaryId === candidate.id);
    return {
      candidate,
      status: publishedIds.has(candidate.id) ? "published" : "unpublished",
      occurrenceCount: matches.length,
      documentCount: new Set(matches.map((match) => match.lessonId)).size,
      occurrences: matches,
    };
  });
}

function location(match: GlossaryCandidate): string {
  return `${match.sourceFile}:${match.line}:${match.column}`;
}

function textReport(summaries: GapSummary[], occurrences: GlossaryCandidate[]): string {
  const publishedCount = summaries.filter((summary) => summary.status === "published").length;
  const lines = [
    `Glossary candidate audit: ${glossaryAuditDocuments.length} documents, ${summaries.length} Phase 2 candidates (${publishedCount} published, ${summaries.length - publishedCount} unpublished), ${occurrences.length} unmarked prose occurrences.`,
    "Review-only report: published candidates are coverage hints; unpublished candidates remain deferred and must still be reviewed semantically before use.",
  ];
  for (const priority of glossaryGapPriorities) {
    const group = summaries.filter((summary) => summary.candidate.priority === priority);
    if (!group.length) continue;
    lines.push("", `## ${priority.toUpperCase()} (${group.length})`);
    for (const summary of group) {
      lines.push(`${summary.candidate.id} · ${summary.candidate.termEn}／${summary.candidate.termZh} [${summary.candidate.category}; ${summary.status}] — ${summary.occurrenceCount} occurrences / ${summary.documentCount} documents`);
      lines.push(`  ${summary.candidate.rationale}`);
      for (const match of summary.occurrences.slice(0, 3)) lines.push(`  - ${location(match)} · ${match.context}`);
      if (summary.occurrenceCount > 3) lines.push(`  - … ${summary.occurrenceCount - 3} more`);
    }
  }
  return lines.join("\n");
}

function markdownReport(summaries: GapSummary[], occurrences: GlossaryCandidate[]): string {
  const categoryLabels = new Map(glossaryCategories.map((category) => [category.id, category.label]));
  const publishedCount = summaries.filter((summary) => summary.status === "published").length;
  const lines = [
    "# PROP-008 Phase 2 候選詞掃描報告",
    "",
    `掃描 17 份文件（15 課、課程前言與 SillyTavern 附錄），共追蹤 ${summaries.length} 個 Phase 2 候選詞，其中 ${publishedCount} 個已發佈、${summaries.length - publishedCount} 個尚未發佈；目前在未標記正文中找到 ${occurrences.length} 處。`,
    "",
    "> 此報告保留 Phase 2 候選基準；已發佈候選只作覆蓋提示，尚未發佈候選仍需語意審查，不能自動寫入正文。",
  ];
  for (const priority of glossaryGapPriorities) {
    const group = summaries.filter((summary) => summary.candidate.priority === priority);
    if (!group.length) continue;
    lines.push("", `## ${priority === "high" ? "首批建議" : priority === "medium" ? "第二批候選" : "低優先候選"}`, "", "| 詞彙 | 分類 | 狀態 | 未標記出現 | 理由 |", "| --- | --- | --- | ---: | --- |");
    for (const summary of group) {
      lines.push(`| \`${summary.candidate.termEn}\`／${summary.candidate.termZh} | ${categoryLabels.get(summary.candidate.category)} | ${summary.status === "published" ? "已發佈" : "未發佈"} | ${summary.occurrenceCount} 處／${summary.documentCount} 份 | ${summary.candidate.rationale} |`);
    }
  }
  return lines.join("\n");
}

async function main(): Promise<void> {
  let options: CliOptions;
  try {
    options = parseOptions(process.argv.slice(2));
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error));
    console.error(usage);
    process.exitCode = 1;
    return;
  }
  if (options.help) {
    console.log(usage);
    return;
  }

  const candidates = glossaryGapCandidates.filter((candidate) => (!options.category || candidate.category === options.category) && (!options.priority || candidate.priority === options.priority));
  validateCandidateNames(candidates);
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
  const occurrences: GlossaryCandidate[] = [];
  for (const document of glossaryAuditDocuments) {
    const markdown = await readFile(path.join(root, document.sourceFile), "utf8");
    occurrences.push(...scanLessonGlossaryCandidates(document, markdown, candidates));
  }
  const summaries = summarize(candidates, occurrences);
  if (options.format === "json") console.log(JSON.stringify({ documents: glossaryAuditDocuments, summaries }, null, 2));
  else if (options.format === "markdown") console.log(markdownReport(summaries, occurrences));
  else console.log(textReport(summaries, occurrences));
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});
