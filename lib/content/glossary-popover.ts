export interface GlossaryAnchorRect {
  top: number;
  right: number;
  bottom: number;
  left: number;
  width: number;
}

export interface GlossaryPopoverPosition {
  left: number;
  top: number;
  width: number;
  placement: "above" | "below";
}

export function getGlossaryPopoverPosition(
  anchor: GlossaryAnchorRect,
  viewport: { width: number; height: number },
  options: { preferredWidth?: number; estimatedHeight?: number; margin?: number; gap?: number } = {},
): GlossaryPopoverPosition {
  const preferredWidth = options.preferredWidth ?? 352;
  const estimatedHeight = options.estimatedHeight ?? 220;
  const margin = options.margin ?? 16;
  const gap = options.gap ?? 10;
  const width = Math.min(preferredWidth, Math.max(0, viewport.width - margin * 2));
  const centeredLeft = anchor.left + anchor.width / 2 - width / 2;
  const left = Math.min(Math.max(margin, centeredLeft), Math.max(margin, viewport.width - margin - width));
  const placement = anchor.top >= estimatedHeight + gap + margin ? "above" : "below";
  return {
    left,
    top: placement === "above" ? anchor.top - gap : anchor.bottom + gap,
    width,
    placement,
  };
}
