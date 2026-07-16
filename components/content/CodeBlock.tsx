"use client";

import { useState } from "react";
import { Highlight, themes } from "prism-react-renderer";

export function CodeBlock({ code, language }: { code: string; language?: string }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try { await navigator.clipboard.writeText(code); setCopied(true); window.setTimeout(() => setCopied(false), 1600); }
    catch { setCopied(false); }
  }
  const prismLanguage = ({ html: "markup", regex: "javascript", js: "javascript", "plain text": "markup", text: "markup" } as Record<string, string>)[language ?? ""] ?? language ?? "markup";
  return <div className="code-block"><div className="code-toolbar"><span>{language || "text"}</span><button type="button" onClick={copy} aria-label="複製程式碼">{copied ? "已複製" : "複製"}</button></div><Highlight theme={themes.vsDark} code={code} language={prismLanguage}>{({ className, style, tokens, getLineProps, getTokenProps }) => <pre className={className} style={style} tabIndex={0}><code>{tokens.map((line, index) => <span key={index} {...getLineProps({ line })}>{line.map((token, tokenIndex) => <span key={tokenIndex} {...getTokenProps({ token })} />)}{"\n"}</span>)}</code></pre>}</Highlight></div>;
}
