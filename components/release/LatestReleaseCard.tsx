import Link from "@/components/common/BaseLink";
import {
  formatReleaseDate,
  getLatestRelease,
  releaseAnchor,
  type Release,
} from "@/content/releases";

type LatestReleaseCardProps = {
  release?: Release;
};

export function LatestReleaseCard({ release = getLatestRelease() }: LatestReleaseCardProps) {
  return (
    <section className="latest-release-card" aria-labelledby="latest-release-title">
      <div className="latest-release-heading">
        <p className="eyebrow">Latest release</p>
        <span className="release-version">v{release.version}</span>
      </div>
      <div className="latest-release-copy">
        <h2 id="latest-release-title">{release.title}</h2>
        <p>{release.summary}</p>
        <p className="latest-release-meta">
          <time dateTime={release.date}>{formatReleaseDate(release.date)}</time>
          <span aria-hidden="true">·</span>
          <span>{release.highlights.length} 項重點更新</span>
        </p>
      </div>
      <Link className="button secondary" href={`/changelog#${releaseAnchor(release.version)}`}>
        查看完整更新紀錄 <span aria-hidden="true">→</span>
      </Link>
    </section>
  );
}
