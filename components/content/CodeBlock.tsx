import { Highlight, type PrismTheme } from "prism-react-renderer";

const adaptiveTheme: PrismTheme = {
  plain: { color: "var(--ink)", backgroundColor: "transparent" },
  styles: [
    { types: ["comment", "prolog", "doctype", "cdata"], style: { color: "var(--muted)", fontStyle: "italic" } },
    { types: ["punctuation", "operator"], style: { color: "var(--ink)" } },
    { types: ["property", "tag", "constant", "symbol", "deleted"], style: { color: "var(--danger)" } },
    { types: ["boolean", "number"], style: { color: "var(--accent-strong)" } },
    { types: ["selector", "attr-name", "string", "char", "builtin", "inserted"], style: { color: "var(--accent-strong)" } },
    { types: ["atrule", "attr-value", "keyword"], style: { color: "var(--danger)" } },
    { types: ["function", "class-name"], style: { color: "var(--accent)" } },
    { types: ["regex", "important", "variable"], style: { color: "var(--accent-strong)" } },
  ],
};

const languageLabels: Record<string, string> = {
  text: "純文字",
  plain: "純文字",
  plaintext: "純文字",
  regex: "正規表示式",
  html: "HTML",
  json: "JSON",
  javascript: "JavaScript",
  js: "JavaScript",
  typescript: "TypeScript",
  ts: "TypeScript",
  css: "CSS",
  shell: "Shell",
  bash: "Shell",
};

export function CodeBlock({ code, language }: { code: string; language?: string }) {
  const rawLanguage = language || "未指定";
  const label = languageLabels[rawLanguage] ?? "程式碼";
  const prismLanguage = ({ html: "markup", regex: "javascript", js: "javascript", plain: "markup", plaintext: "markup", text: "markup" } as Record<string, string>)[rawLanguage] ?? rawLanguage ?? "markup";
  return <div className="code-block"><div className="code-meta"><span>{label}</span><span aria-hidden="true">·</span><code>{rawLanguage}</code></div><Highlight theme={adaptiveTheme} code={code} language={prismLanguage}>{({ className, style, tokens, getLineProps, getTokenProps }) => <pre className={className} style={{ ...style, backgroundColor: undefined }} tabIndex={0}><code>{tokens.map((line, index) => <span key={index} {...getLineProps({ line })}>{line.map((token, tokenIndex) => <span key={tokenIndex} {...getTokenProps({ token })} />)}{"\n"}</span>)}</code></pre>}</Highlight></div>;
}
