"use client";

import { useState } from "react";
import { withBasePath } from "@/lib/paths";
import { savePlaygroundInitialState } from "@/lib/regex/initial-state";

function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }
  return <button className="regex-rule-copy" type="button" onClick={copy} aria-label={`複製${label}`}>{copied ? "已複製" : "複製"}</button>;
}

export function RegexRuleCard({ title, input, find, replace, outputHtml, safeOutputHtml }: { title?: string; input: string; find: string; replace: string; outputHtml: string; safeOutputHtml: string }) {
  return <figure className="regex-rule-figure">
    {title && <figcaption>{title}</figcaption>}
    <div className="regex-rule-card">
      <div className="regex-rule-row">
        <strong>Input</strong>
        <code>{input}</code>
        <CopyButton value={input} label=" Input" />
      </div>
      <div className="regex-rule-row">
        <strong>Find Regex</strong>
        <code>{find}</code>
        <CopyButton value={find} label=" Find Regex" />
      </div>
      <div className="regex-rule-row">
        <strong>Replace With</strong>
        <code>{replace || <span className="regex-rule-empty">留空</span>}</code>
        <CopyButton value={replace} label=" Replace With" />
      </div>
      <div className="regex-rule-row regex-rule-output-row">
        <strong>Output</strong>
        <div className="regex-rule-output-grid">
          <div>
            <span className="regex-rule-output-label">Output HTML</span>
            <code>{outputHtml}</code>
          </div>
          <div>
            <span className="regex-rule-output-label">Output View</span>
            <div className="regex-rule-view" dangerouslySetInnerHTML={{ __html: safeOutputHtml }} />
          </div>
        </div>
      </div>
    </div>
  </figure>;
}

export function PlaygroundTestCard({ pattern, input, replace, flags = "", expectedCapture }: { pattern: string; input: string; replace: string; flags?: string; expectedCapture?: string }) {
  function openPlayground() {
    const href = savePlaygroundInitialState(window.sessionStorage, { pattern, input, replacement: replace, flags });
    window.location.assign(withBasePath(href));
  }
  return <figure className="regex-rule-figure playground-test-figure">
    <div className="regex-rule-card playground-test-card">
      <div className="regex-rule-row">
        <strong>Input</strong>
        <code>{input}</code>
        <CopyButton value={input} label=" Input" />
      </div>
      <div className="regex-rule-row">
        <strong>Find Regex</strong>
        <code>{pattern}</code>
        <CopyButton value={pattern} label=" Find Regex" />
      </div>
      <div className="regex-rule-row">
        <strong>Replace With</strong>
        <code>{replace || <span className="regex-rule-empty">留空</span>}</code>
        <CopyButton value={replace} label=" Replace With" />
      </div>
      {expectedCapture && <div className="regex-rule-row playground-expected-row">
        <strong>Expected Capture</strong>
        <div className="playground-expected">{expectedCapture}</div>
      </div>}
    </div>
    <div className="playground-test-actions"><button className="button secondary" type="button" onClick={openPlayground}>帶入 Playground →</button></div>
  </figure>;
}
