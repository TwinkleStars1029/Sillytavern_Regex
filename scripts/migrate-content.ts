/**
 * Phase 0 migration manifest. This script intentionally performs no writes;
 * later phases can consume the mapping while the original Markdown remains
 * the source of truth.
 */
const manifest = [
  { lessons: [1], source: "content/course/ch1.md" },
  { lessons: [2], source: "content/course/ch2.md" },
  ...Array.from({ length: 13 }, (_, index) => ({ lessons: [index + 3], source: `content/course/ch${index + 3}.md` })),
];

console.log(JSON.stringify({ mode: "dry-run", manifest }, null, 2));
