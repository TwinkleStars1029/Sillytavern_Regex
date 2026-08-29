"use client";

import { useEffect, useRef, useState } from "react";

type CopyState = "idle" | "success" | "error";

export function CopyPromptButton({ label, prompt }: { label: string; prompt: string }) {
  const [state, setState] = useState<CopyState>("idle");
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => () => {
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
    }
  }, []);

  async function copyPrompt() {
    if (!navigator.clipboard?.writeText) {
      setState("error");
      return;
    }

    try {
      await navigator.clipboard.writeText(prompt);
      setState("success");
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
      resetTimerRef.current = window.setTimeout(() => setState("idle"), 2400);
    } catch {
      setState("error");
    }
  }

  const buttonLabel = state === "success" ? "已複製" : "複製 Prompt";
  const statusText =
    state === "success"
      ? "Prompt 已複製到剪貼簿。"
      : state === "error"
        ? "無法自動複製，請選取上方文字手動複製。"
        : "";

  return (
    <div className="prompt-copy">
      <button
        type="button"
        className="button secondary prompt-copy-button"
        onClick={() => void copyPrompt()}
        aria-label={`複製 Prompt：${label}`}
      >
        {buttonLabel}
      </button>
      <p className="prompt-copy-status" role="status" aria-live="polite" aria-atomic="true">
        {statusText}
      </p>
    </div>
  );
}
