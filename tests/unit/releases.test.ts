import assert from "node:assert/strict";
import test from "node:test";
import {
  formatReleaseDate,
  getLatestRelease,
  getPublishedReleases,
  releaseAnchor,
  releases,
  type Release,
} from "../../content/releases/index.ts";

test("release records are valid and ordered newest first", () => {
  const published = getPublishedReleases();
  const versions = new Set<string>();

  assert.equal(published[0]?.version, "1.1.0");
  assert.ok(published.length >= 2);

  for (const release of published) {
    assert.match(release.version, /^\d+\.\d+\.\d+$/);
    assert.match(release.date, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(Number.isFinite(Date.parse(`${release.date}T00:00:00+08:00`)));
    assert.ok(release.title.length > 0);
    assert.ok(release.summary.length > 0);
    assert.ok(release.highlights.length >= 3);
    assert.equal(versions.has(release.version), false);
    versions.add(release.version);
  }
});

test("release helpers return published latest release and stable anchors", () => {
  assert.equal(getLatestRelease().version, "1.1.0");
  assert.equal(releaseAnchor("1.1.0"), "v1-1-0");
  assert.equal(releaseAnchor("2.0.0-beta.1"), "v2-0-0-beta-1");
  assert.equal(formatReleaseDate("2026-08-22"), "2026.08.22");
  assert.equal(formatReleaseDate("coming-soon"), "coming-soon");
});

test("release sorting excludes drafts and falls back to semantic version on same date", () => {
  const source = [
    {
      version: "9.9.9",
      date: "2026-09-01",
      title: "Draft",
      summary: "Not visible yet",
      highlights: ["Draft only", "Draft only", "Draft only"],
      status: "draft",
    },
    {
      version: "1.10.0",
      date: "2026-08-22",
      title: "Patch B",
      summary: "Published patch B",
      highlights: ["One", "Two", "Three"],
      status: "published",
    },
    {
      version: "1.2.0",
      date: "2026-08-22",
      title: "Patch A",
      summary: "Published patch A",
      highlights: ["One", "Two", "Three"],
      status: "published",
    },
  ] satisfies readonly Release[];

  assert.deepEqual(
    getPublishedReleases(source).map((release) => release.version),
    ["1.10.0", "1.2.0"],
  );
});

test("release helpers fail clearly when no published release exists", () => {
  assert.throws(() => getLatestRelease([]), /至少需要一筆已發布/);
  assert.equal(releases.some((release) => release.status === "published"), true);
});
