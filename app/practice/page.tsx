import type { Metadata } from "next";
import Link from "@/components/common/BaseLink";
import { PracticeCenter } from "@/components/practice/PracticeCenter";
import { exercises } from "@/lib/content/exercises";
import { getLessons } from "@/lib/content/loader";
import { pageMetadata } from "@/lib/metadata";
export const metadata:Metadata=pageMetadata("練習中心","依課程、階段、難度、題型與狀態篩選 Regex 互動題。","/practice");
export default function PracticePage(){const lessons=getLessons().map(({id,title})=>({id,title}));return <main className="standard-page"><header className="page-hero"><p className="eyebrow">Practice center</p><h1>練習中心</h1><p>從 20 課完整題庫挑選練習，或直接進入綜合挑戰與錯題重練。</p><div className="hero-actions"><Link className="button secondary" href="/practice/challenges">綜合挑戰</Link><Link className="button secondary" href="/practice/review">錯題重練</Link></div></header><PracticeCenter exercises={exercises} lessons={lessons}/></main>}
