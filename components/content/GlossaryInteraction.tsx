"use client";

import { type FocusEvent, type KeyboardEvent as ReactKeyboardEvent, type MouseEvent, type ReactNode, useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { glossaryItems } from "@/content/glossary/index";
import { getGlossaryPopoverPosition, type GlossaryPopoverPosition } from "@/lib/content/glossary-popover";
import { glossaryCategoryLabels } from "@/lib/library/types";
import { withBasePath } from "@/lib/paths";

type OpenMode = "hover" | "focus" | "click";

function glossaryTrigger(target: EventTarget | null): HTMLAnchorElement | null {
  return target instanceof Element ? target.closest<HTMLAnchorElement>("a.glossary-term") : null;
}

export function GlossaryInteraction({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLAnchorElement | null>(null);
  const modeRef = useRef<OpenMode | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const focusPopoverRef = useRef(false);
  const suppressRestoreFocusRef = useRef(false);
  const [activeId, setActiveId] = useState<string>();
  const [position, setPosition] = useState<GlossaryPopoverPosition>();
  const reactId = useId().replace(/:/g, "");
  const popoverId = `glossary-popover-${reactId}`;
  const titleId = `${popoverId}-title`;
  const descriptionId = `${popoverId}-description`;
  const itemById = useMemo(() => new Map(glossaryItems.filter((item) => item.status === "published").map((item) => [item.id, item])), []);
  const activeItem = activeId ? itemById.get(activeId) : undefined;

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = null;
  }, []);

  const updatePosition = useCallback(() => {
    const trigger = triggerRef.current;
    if (!trigger) return;
    setPosition(getGlossaryPopoverPosition(trigger.getBoundingClientRect(), { width: window.innerWidth, height: window.innerHeight }));
  }, []);

  const close = useCallback((restoreFocus = false) => {
    clearCloseTimer();
    const trigger = triggerRef.current;
    setActiveId(undefined);
    setPosition(undefined);
    modeRef.current = null;
    focusPopoverRef.current = false;
    if (restoreFocus) requestAnimationFrame(() => {
      suppressRestoreFocusRef.current = true;
      trigger?.focus();
      requestAnimationFrame(() => { suppressRestoreFocusRef.current = false; });
    });
  }, [clearCloseTimer]);

  const open = useCallback((trigger: HTMLAnchorElement, mode: OpenMode, focusPopover = false) => {
    const id = trigger.dataset.glossaryId;
    if (!id || !itemById.has(id)) return;
    clearCloseTimer();
    triggerRef.current = trigger;
    modeRef.current = mode;
    focusPopoverRef.current = focusPopover;
    setActiveId(id);
    setPosition(getGlossaryPopoverPosition(trigger.getBoundingClientRect(), { width: window.innerWidth, height: window.innerHeight }));
  }, [clearCloseTimer, itemById]);

  const scheduleHoverClose = useCallback(() => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      if (modeRef.current === "hover") close();
    }, 140);
  }, [clearCloseTimer, close]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const triggers = root.querySelectorAll<HTMLAnchorElement>("a.glossary-term");
    for (const trigger of triggers) {
      const expanded = trigger === triggerRef.current && Boolean(activeItem);
      trigger.setAttribute("aria-haspopup", "dialog");
      trigger.setAttribute("aria-expanded", String(expanded));
      if (expanded) {
        trigger.setAttribute("aria-controls", popoverId);
        trigger.setAttribute("aria-describedby", descriptionId);
      } else {
        trigger.removeAttribute("aria-controls");
        trigger.removeAttribute("aria-describedby");
      }
    }
  }, [activeItem, descriptionId, popoverId]);

  useEffect(() => {
    if (!activeItem) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close(true);
      }
    };
    const onPointerDown = (event: globalThis.PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (triggerRef.current?.contains(target) || popoverRef.current?.contains(target)) return;
      close();
    };
    const onViewportChange = () => updatePosition();
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("resize", onViewportChange);
    window.addEventListener("scroll", onViewportChange, true);
    const observer = new ResizeObserver(onViewportChange);
    if (triggerRef.current) observer.observe(triggerRef.current);
    if (popoverRef.current) observer.observe(popoverRef.current);
    if (focusPopoverRef.current) {
      focusPopoverRef.current = false;
      requestAnimationFrame(() => popoverRef.current?.querySelector<HTMLAnchorElement>(".glossary-popover-link")?.focus());
    }
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("resize", onViewportChange);
      window.removeEventListener("scroll", onViewportChange, true);
      observer.disconnect();
    };
  }, [activeItem, close, updatePosition]);

  useEffect(() => () => clearCloseTimer(), [clearCloseTimer]);

  function handleMouseOver(event: MouseEvent<HTMLDivElement>) {
    const trigger = glossaryTrigger(event.target);
    if (!trigger || trigger.contains(event.relatedTarget as Node | null)) return;
    open(trigger, "hover");
  }

  function handleMouseOut(event: MouseEvent<HTMLDivElement>) {
    const trigger = glossaryTrigger(event.target);
    const next = event.relatedTarget;
    if (!trigger || (next instanceof Node && (trigger.contains(next) || popoverRef.current?.contains(next)))) return;
    scheduleHoverClose();
  }

  function handleFocus(event: FocusEvent<HTMLDivElement>) {
    const trigger = glossaryTrigger(event.target);
    if (trigger && suppressRestoreFocusRef.current) {
      suppressRestoreFocusRef.current = false;
      return;
    }
    if (trigger) open(trigger, "focus");
  }

  function handleBlur(event: FocusEvent<HTMLDivElement>) {
    const next = event.relatedTarget;
    if (next instanceof Node && (glossaryTrigger(next) || popoverRef.current?.contains(next))) return;
    if (modeRef.current === "focus") close();
  }

  function handleClick(event: MouseEvent<HTMLDivElement>) {
    const trigger = glossaryTrigger(event.target);
    if (!trigger) return;
    event.preventDefault();
    if (trigger === triggerRef.current && activeId && modeRef.current === "click") {
      close();
      return;
    }
    open(trigger, "click", event.detail === 0);
  }

  function handleKeyDown(event: ReactKeyboardEvent<HTMLDivElement>) {
    const trigger = glossaryTrigger(event.target);
    if (!trigger || (event.key !== "Enter" && event.key !== " ")) return;
    event.preventDefault();
    if (trigger === triggerRef.current && activeId && modeRef.current === "click") {
      close();
      return;
    }
    open(trigger, "click", true);
  }

  return (
    <div ref={rootRef} className="glossary-interaction" onMouseOver={handleMouseOver} onMouseOut={handleMouseOut} onFocusCapture={handleFocus} onBlurCapture={handleBlur} onClick={handleClick} onKeyDownCapture={handleKeyDown}>
      {children}
      {activeItem && position && (
        <div
          ref={popoverRef}
          id={popoverId}
          className={`glossary-popover glossary-popover-${position.placement}`}
          role="dialog"
          aria-modal="false"
          aria-labelledby={titleId}
          aria-describedby={descriptionId}
          style={{ left: position.left, top: position.top, width: position.width }}
          onPointerEnter={clearCloseTimer}
          onPointerLeave={(event) => {
            const next = event.relatedTarget;
            if (next instanceof Node && triggerRef.current?.contains(next)) return;
            scheduleHoverClose();
          }}
        >
          <div className="glossary-popover-heading">
            <div><span className="glossary-popover-kicker">字典詞彙</span><h2 id={titleId}>{activeItem.termZh}</h2><p className="glossary-popover-term-en" lang="en">{activeItem.termEn}</p><p className="glossary-category-badge glossary-popover-category">{glossaryCategoryLabels.get(activeItem.category)}</p></div>
            <button type="button" className="glossary-popover-close" aria-label="關閉詞彙解釋" onClick={() => close(true)}>×</button>
          </div>
          <p id={descriptionId}>{activeItem.definition}</p>
          <code>{activeItem.syntax}</code>
          <a className="glossary-popover-link" href={withBasePath(`/glossary#${activeItem.id}`)}>查看完整字典條目<span aria-hidden="true"> →</span></a>
        </div>
      )}
    </div>
  );
}
