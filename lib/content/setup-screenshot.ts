export interface SetupScreenshotBlock {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

const screenshotPath = /^\/images\/sillytavern\/[a-z0-9]+(?:-[a-z0-9]+)*\.webp$/;

export function isSetupScreenshotBlock(value: unknown): value is SetupScreenshotBlock {
  if (!value || typeof value !== "object") return false;
  const screenshot = value as Record<string, unknown>;
  return typeof screenshot.src === "string"
    && screenshotPath.test(screenshot.src)
    && typeof screenshot.alt === "string"
    && Boolean(screenshot.alt.trim())
    && typeof screenshot.caption === "string"
    && Boolean(screenshot.caption.trim())
    && typeof screenshot.width === "number"
    && Number.isInteger(screenshot.width)
    && screenshot.width > 0
    && screenshot.width <= 4_000
    && typeof screenshot.height === "number"
    && Number.isInteger(screenshot.height)
    && screenshot.height > 0
    && screenshot.height <= 4_000;
}

export function parseSetupScreenshotBlock(source: string): SetupScreenshotBlock | null {
  try {
    const value: unknown = JSON.parse(source);
    if (!isSetupScreenshotBlock(value)) return null;
    return {
      src: value.src,
      alt: value.alt,
      caption: value.caption,
      width: value.width,
      height: value.height,
    };
  } catch {
    return null;
  }
}
