import {
  formatReleaseDate,
  getPublishedReleases,
  releaseAnchor,
  type Release,
} from "@/content/releases";

type ReleaseTimelineProps = {
  items?: readonly Release[];
};

export function ReleaseTimeline({ items }: ReleaseTimelineProps) {
  const releases = getPublishedReleases(items);

  if (releases.length === 0) {
    throw new Error("至少需要一筆已發布的版本資料。");
  }

  return (
    <ol className="release-timeline" aria-label="版本更新紀錄">
      {releases.map((release, index) => (
        <li key={release.version}>
          <article
            id={releaseAnchor(release.version)}
            className={`release-entry${index === 0 ? " release-entry-latest" : ""}`}
          >
            <header className="release-entry-header">
              <div>
                <p className="eyebrow">{index === 0 ? "Latest" : "Release"}</p>
                <h2>
                  <span className="release-version">v{release.version}</span>
                  {release.title}
                </h2>
              </div>
              <time dateTime={release.date}>{formatReleaseDate(release.date)}</time>
            </header>
            <p className="release-entry-summary">{release.summary}</p>
            <ul>
              {release.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
            {release.notice ? (
              <aside className="release-notice">
                <strong>需要注意</strong>
                <p>{release.notice}</p>
              </aside>
            ) : null}
          </article>
        </li>
      ))}
    </ol>
  );
}
