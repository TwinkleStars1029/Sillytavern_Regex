"use client";

import { useState } from "react";
import { clearLearningState } from "@/lib/storage/progress-store";

export function ClearProgressButton() {
  const [message, setMessage] = useState("");
  return <div><button className="button danger" type="button" onClick={() => { clearLearningState(window.localStorage); window.dispatchEvent(new CustomEvent("learning-state-change")); setMessage("進度已清除。主題會在重新整理後回到系統設定。"); }}>清除所有本機進度</button><p role="status">{message}</p></div>;
}
