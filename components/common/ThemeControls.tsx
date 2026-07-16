"use client";

import { useState } from "react";
import { readLearningState, writeLearningState, type FontScale, type ThemePreference } from "@/lib/storage/progress-store";
import { useLearningState } from "@/lib/storage/use-learning-state";

function applyPreferences(theme: ThemePreference, fontScale: FontScale) {
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.dataset.fontScale = fontScale;
  root.style.colorScheme = theme === "system" ? "light dark" : theme;
}

export function ThemeControls() {
  const stored = useLearningState();
  const [themeOverride, setThemeOverride] = useState<ThemePreference>();
  const [scaleOverride, setScaleOverride] = useState<FontScale>();
  const theme = themeOverride ?? stored.theme;
  const fontScale = scaleOverride ?? stored.fontScale;
  function update(nextTheme: ThemePreference, nextScale: FontScale) {
    setThemeOverride(nextTheme); setScaleOverride(nextScale); applyPreferences(nextTheme, nextScale);
    writeLearningState(window.localStorage, { ...readLearningState(window.localStorage), theme: nextTheme, fontScale: nextScale });
    window.dispatchEvent(new CustomEvent("learning-state-change"));
  }
  return (
    <div className="preference-controls" aria-label="顯示偏好">
      <label>主題<select value={theme} onChange={(event) => update(event.target.value as ThemePreference, fontScale)}><option value="system">跟隨系統</option><option value="light">淺色</option><option value="dark">深色</option></select></label>
      <label>字級<select value={fontScale} onChange={(event) => update(theme, event.target.value as FontScale)}><option value="small">小</option><option value="medium">中</option><option value="large">大</option></select></label>
    </div>
  );
}
