"use client";

import { useMemo, useSyncExternalStore } from "react";
import { defaultLearningState, migrateLearningState, STORAGE_KEY } from "./progress-store";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("learning-state-change", callback);
  return () => { window.removeEventListener("storage", callback); window.removeEventListener("learning-state-change", callback); };
}

export function useLearningState() {
  const snapshot = useSyncExternalStore(subscribe, () => window.localStorage.getItem(STORAGE_KEY) ?? "", () => "");
  return useMemo(() => {
    if (!snapshot) return defaultLearningState();
    try { return migrateLearningState(JSON.parse(snapshot)); } catch { return defaultLearningState(); }
  }, [snapshot]);
}
