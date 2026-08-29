import type { Metadata } from "next";
import { ReleaseTimeline } from "@/components/release/ReleaseTimeline";
import { absoluteSiteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "版本更新紀錄｜Regex Tavern",
  description: "查看 Regex Tavern 的教材、工具、SillyTavern 指南與站務更新。",
  alternates: {
    canonical: absoluteSiteUrl("/changelog"),
  },
  openGraph: {
    title: "版本更新紀錄｜Regex Tavern",
    description: "查看 Regex Tavern 的教材、工具、SillyTavern 指南與站務更新。",
    url: absoluteSiteUrl("/changelog"),
  },
};

export default function ChangelogPage() {
  return (
    <main className="standard-page prose-page release-page">
      <header className="page-hero">
        <p className="eyebrow">Changelog</p>
        <h1>版本更新紀錄</h1>
        <p>
          這裡集中整理本站的教材、工具、SillyTavern 指南與品質檢查更新，方便回頭確認每次改版改了什麼。
        </p>
      </header>

      <ReleaseTimeline />
    </main>
  );
}
