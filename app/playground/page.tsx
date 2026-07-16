import type { Metadata } from "next";
import { RegexPlayground } from "@/components/playground/RegexPlayground";
import { defaultPlaygroundState } from "@/lib/regex/initial-state";

export const metadata: Metadata = { title: "Regex Playground", description: "在站內安全執行 JavaScript Regex，查看匹配、捕捉組與替換結果。", alternates: { canonical: "/playground" }, openGraph: { title: "Regex Playground", description: "安全、可視化、接近 SillyTavern 使用方式的 Regex 實驗室。", url: "/playground" } };
type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };
const short = (value: string | string[] | undefined, fallback: string, max: number) => typeof value === "string" && value.length <= max ? value : fallback;

export default async function PlaygroundPage({ searchParams }: Props) {
  const query = await searchParams;
  const pattern = short(query.pattern, defaultPlaygroundState.pattern, 500);
  const initialState = { pattern, flags: short(query.flags, pattern.startsWith("/") ? "" : defaultPlaygroundState.flags, 10), replacement: short(query.replace, defaultPlaygroundState.replacement, 2_000), input: short(query.input, defaultPlaygroundState.input, 2_000) };
  return <main className="playground-page"><header className="page-hero"><p className="eyebrow">Safe regex lab</p><h1>Regex Playground</h1><p>直接測試 Pattern、Flags 與 Replace。運算在可逾時終止的 Worker 中進行，HTML 預覽預設關閉。</p></header><RegexPlayground initialState={initialState} /></main>;
}
