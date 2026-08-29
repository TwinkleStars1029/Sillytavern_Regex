import { withBasePath } from "@/lib/paths";
import type { SetupScreenshotBlock } from "@/lib/content/setup-screenshot";

export function SetupScreenshot({ src, alt, caption, width, height }: SetupScreenshotBlock) {
  const resolvedSrc = withBasePath(src);
  return <figure className="setup-screenshot">
    <div className="setup-screenshot-media">
      {/* eslint-disable-next-line @next/next/no-img-element -- Pre-optimized documentation WebP needs a stable GitHub Pages base path and original-file link. */}
      <img src={resolvedSrc} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
    </div>
    <figcaption>
      <span>{caption}</span>
      <a className="setup-screenshot-original" href={resolvedSrc} target="_blank" rel="noopener noreferrer">查看原尺寸<span className="external-mark" aria-label="（另開新視窗）">↗</span></a>
    </figcaption>
  </figure>;
}
