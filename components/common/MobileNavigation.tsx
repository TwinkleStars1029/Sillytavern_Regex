"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import Link from "@/components/common/BaseLink";
import type { NavigationGroup } from "@/lib/navigation";
import { BASE_PATH } from "@/lib/paths";
import { ThemeControls } from "./ThemeControls";

export function MobileNavigation({ groups }: { groups: readonly NavigationGroup[] }) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const panelId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const normalizedPathname = BASE_PATH && pathname.startsWith(BASE_PATH)
    ? pathname.slice(BASE_PATH.length) || "/"
    : pathname;

  function closeMenu(restoreFocus = true) {
    setIsOpen(false);
    if (restoreFocus) window.requestAnimationFrame(() => triggerRef.current?.focus());
  }

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    const desktopQuery = window.matchMedia("(min-width: 761px)");
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;

      const focusable = Array.from(panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ));
      const first = focusable[0];
      const last = focusable.at(-1);
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    function handleDesktopChange(event: MediaQueryListEvent) {
      if (event.matches) closeMenu(false);
    }

    document.addEventListener("keydown", handleKeyDown);
    desktopQuery.addEventListener("change", handleDesktopChange);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      desktopQuery.removeEventListener("change", handleDesktopChange);
    };
  }, [isOpen]);

  return (
    <div className="mobile-menu">
      <button
        ref={triggerRef}
        className="mobile-menu-trigger"
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen(true)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
        <span>選單</span>
      </button>
      {isOpen ? createPortal(
        <div className="mobile-menu-layer">
          <button className="mobile-menu-backdrop" type="button" tabIndex={-1} aria-label="關閉選單" onClick={() => closeMenu()} />
          <aside ref={panelRef} id={panelId} className="mobile-menu-panel" role="dialog" aria-modal="true" aria-labelledby={`${panelId}-title`}>
            <header>
              <div><span className="eyebrow">Navigation</span><h2 id={`${panelId}-title`}>導覽選單</h2></div>
              <button ref={closeRef} className="mobile-menu-close" type="button" aria-label="關閉選單" onClick={() => closeMenu()}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
              </button>
            </header>
            <div className="mobile-menu-groups">
              {groups.map((group) => (
                <section className="mobile-menu-group" key={group.id} aria-labelledby={`${panelId}-${group.id}`}>
                  <p className="eyebrow">{group.eyebrow}</p>
                  <h3 id={`${panelId}-${group.id}`}>{group.label}</h3>
                  <nav aria-label={`${group.label}導覽`}>
                    {group.items.map((item) => {
                      const isCurrent = normalizedPathname === item.href || normalizedPathname.startsWith(`${item.href}/`);
                      return <Link key={item.href} href={item.href} aria-current={isCurrent ? "page" : undefined} onClick={() => closeMenu(false)}>{item.label}</Link>;
                    })}
                  </nav>
                </section>
              ))}
            </div>
            <div className="mobile-menu-preferences"><strong>顯示偏好</strong><ThemeControls /></div>
          </aside>
        </div>,
        document.body,
      ) : null}
    </div>
  );
}
