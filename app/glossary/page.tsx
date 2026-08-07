import type { Metadata } from "next"; import { GlossaryLibrary } from "@/components/library/GlossaryLibrary"; import { glossaryItems } from "@/content/glossary/index"; import { getLessons } from "@/lib/content/loader";
import { pageMetadata } from "@/lib/metadata";
export const metadata:Metadata=pageMetadata("Regex 與 SillyTavern 字典","常用 Regex 與 SillyTavern 術語的白話說明。","/glossary");
export default function GlossaryPage(){return <main className="standard-page"><header className="page-hero"><p className="eyebrow">Glossary</p><h1>Regex 與 SillyTavern 字典</h1><p>可用中文、英文或語法搜尋，也能依 Regex、程式資料或 SillyTavern 功能分類瀏覽。</p></header><GlossaryLibrary items={glossaryItems} lessonSlugs={Object.fromEntries(getLessons().map((x)=>[x.id,x.slug]))}/></main>}
