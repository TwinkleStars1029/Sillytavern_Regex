"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CaptureGroupTable } from "./CaptureGroupTable";
import { HtmlPreview } from "./HtmlPreview";
import { MatchHighlighter } from "./MatchHighlighter";
import { RegexErrorMessage } from "./RegexErrorMessage";
import { defaultPlaygroundState, readPlaygroundInitialState } from "@/lib/regex/initial-state";
import { parsePattern } from "@/lib/regex/parse-pattern";
import { RegexWorkerClient } from "@/lib/regex/worker-client";
import { MAX_INPUT_LENGTH, type PlaygroundInitialState, type RegexExecutionResponse } from "@/lib/regex/types";

const flagHelp: Record<string, string> = { g: "全域", i: "忽略大小寫", m: "多行", s: "點號跨行", u: "Unicode" };
type ResultTab = "matches" | "captures" | "output";

export function RegexPlayground({ initialState = defaultPlaygroundState }: { initialState?: PlaygroundInitialState }) {
  const [pattern, setPattern] = useState(initialState.pattern); const [flags, setFlags] = useState(initialState.flags);
  const [replacement, setReplacement] = useState(initialState.replacement); const [input, setInput] = useState(initialState.input);
  const [result, setResult] = useState<RegexExecutionResponse>(); const [running, setRunning] = useState(false);
  const [autoRun, setAutoRun] = useState(true); const [tab, setTab] = useState<ResultTab>("matches"); const [preview, setPreview] = useState(false); const [copied, setCopied] = useState("");
  const clientRef = useRef<RegexWorkerClient | null>(null); const runNumber = useRef(0);

  useEffect(() => {
    const session = readPlaygroundInitialState(window.sessionStorage, initialState);
    if (session !== initialState) queueMicrotask(() => { setPattern(session.pattern); setFlags(session.flags); setReplacement(session.replacement); setInput(session.input); });
    return () => clientRef.current?.dispose();
  }, [initialState]);

  const execute = useCallback(async () => {
    const parsed = parsePattern(pattern, flags); setPreview(false);
    if (!parsed.ok) { setResult({ ok: false, error: parsed.error }); return; }
    const currentRun = ++runNumber.current; setRunning(true);
    clientRef.current ??= new RegexWorkerClient(() => new Worker(new URL("../../workers/regex.worker.ts", import.meta.url), { type: "module", name: "regex-runner" }));
    const next = await clientRef.current.execute({ pattern: parsed.pattern, flags: parsed.flags, replacement, input });
    if (currentRun === runNumber.current) { setResult(next); setRunning(false); }
  }, [flags, input, pattern, replacement]);

  useEffect(() => { if (!autoRun) return; const timer = window.setTimeout(() => void execute(), 350); return () => window.clearTimeout(timer); }, [autoRun, execute]);

  function toggleFlag(flag: string) {
    const parsed = parsePattern(pattern, flags);
    const currentPattern = parsed.ok && parsed.notation === "literal" ? parsed.pattern : pattern;
    const currentFlags = parsed.ok ? parsed.flags : flags;
    setPattern(currentPattern); setFlags(currentFlags.includes(flag) ? currentFlags.replace(flag, "") : `${currentFlags}${flag}`);
  }
  function reset() { const value = initialState; setPattern(value.pattern); setFlags(value.flags); setReplacement(value.replacement); setInput(value.input); setResult(undefined); setPreview(false); }
  function clear() { setPattern(""); setFlags(""); setReplacement(""); setInput(""); setResult(undefined); setPreview(false); }
  async function copy(value: string, name: string) { try { await navigator.clipboard.writeText(value); setCopied(name); window.setTimeout(() => setCopied(""), 1400); } catch { setCopied(""); } }
  const successful = result?.ok ? result : undefined;

  return <div className="playground-shell" onKeyDown={(event) => { if ((event.ctrlKey || event.metaKey) && event.key === "Enter") { event.preventDefault(); void execute(); } }}>
    <section className="playground-editor" aria-label="Regex 編輯器">
      <div className="field pattern-field"><label htmlFor="regex-pattern">Pattern</label><input id="regex-pattern" spellCheck={false} value={pattern} onChange={(event) => setPattern(event.target.value)} placeholder="例如：/<story>([\s\S]*?)<\/story>/g" /></div>
      <fieldset className="flag-field"><legend>Flags</legend><div className="flag-row">{Object.entries(flagHelp).map(([flag, label]) => <label key={flag} title={label}><input type="checkbox" checked={flags.includes(flag)} onChange={() => toggleFlag(flag)} /><span>{flag}</span><small>{label}</small></label>)}</div><label className="flags-text">手動輸入<input aria-label="Flags 手動輸入" spellCheck={false} value={flags} onChange={(event) => setFlags(event.target.value)} /></label></fieldset>
      <div className="field"><label htmlFor="regex-replace">Replace <span>可留空刪除；支援 $1 與 {"{{match}}"}</span></label><textarea id="regex-replace" spellCheck={false} rows={3} value={replacement} onChange={(event) => setReplacement(event.target.value)} /></div>
      <div className="field"><label htmlFor="regex-input">測試原文 <span>{input.length.toLocaleString()} / {MAX_INPUT_LENGTH.toLocaleString()}</span></label><textarea id="regex-input" spellCheck={false} rows={10} maxLength={MAX_INPUT_LENGTH + 1} value={input} onChange={(event) => setInput(event.target.value)} /></div>
      <div className="playground-actions"><button className="button primary" type="button" onClick={() => void execute()} disabled={running}>{running ? "執行中…" : "執行 Regex"}</button><label className="auto-run"><input type="checkbox" checked={autoRun} onChange={(event) => setAutoRun(event.target.checked)} /> 即時執行（350ms）</label><button className="button secondary" type="button" onClick={reset}>重設</button><button className="button secondary" type="button" onClick={clear}>清除</button><button className="button secondary" type="button" onClick={() => void copy(JSON.stringify({ pattern, flags, replacement, input }, null, 2), "settings")}>{copied === "settings" ? "已複製設定" : "複製設定"}</button><kbd>Ctrl / ⌘ + Enter</kbd></div>
    </section>
    <section className="playground-results" aria-label="Regex 執行結果" aria-busy={running}>
      <header><div><p className="eyebrow">Result</p><h2>執行結果</h2></div>{successful && <p><strong>{successful.matches.length.toLocaleString()}</strong> 筆匹配 · {successful.durationMs.toFixed(2)}ms</p>}</header>
      {result && !result.ok && <RegexErrorMessage error={result.error} />}
      {successful && <>
        {successful.warnings.map((warning) => <div className="regex-warning" role="status" key={warning}>{warning}</div>)}
        <MatchHighlighter input={input} matches={successful.matches} />
        <div className="result-tabs" role="tablist" aria-label="結果檢視">{(["matches", "captures", "output"] as ResultTab[]).map((item) => <button role="tab" aria-selected={tab === item} key={item} onClick={() => setTab(item)}>{item === "matches" ? "匹配清單" : item === "captures" ? "捕捉組" : "替換結果"}</button>)}</div>
        <div role="tabpanel" className="result-panel">{tab === "matches" && <ol className="match-list">{successful.matches.length ? successful.matches.map((match) => <li key={`${match.number}-${match.index}`}><strong>Match {match.number}</strong><span>index {match.index}–{match.end}</span><code>{match.text || "（零長度）"}</code></li>) : <li className="empty-result">沒有找到符合內容。</li>}</ol>}{tab === "captures" && <CaptureGroupTable matches={successful.matches} />}{tab === "output" && <><div className="output-heading"><span>{successful.replacement === input ? "輸出與原文相同" : "已產生替換差異"}</span><button type="button" onClick={() => void copy(successful.replacement, "output")}>{copied === "output" ? "已複製" : "複製輸出"}</button></div><pre className="replacement-output">{successful.replacement}</pre><button className="button secondary preview-toggle" type="button" aria-expanded={preview} onClick={() => setPreview((value) => !value)}>{preview ? "關閉渲染預覽" : "主動開啟安全 HTML 預覽"}</button>{preview && <HtmlPreview html={successful.replacement} />}</>}</div>
      </>}
      {!result && <div className="playground-empty"><p>輸入 Pattern 後按「執行 Regex」，這裡會顯示高亮、捕捉組與替換結果。</p></div>}
    </section>
  </div>;
}
