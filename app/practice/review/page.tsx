import type { Metadata } from "next";
import { ReviewPractice } from "@/components/practice/ReviewPractice";
import { exercises } from "@/lib/content/exercises";
import { pageMetadata } from "@/lib/metadata";
export const metadata:Metadata=pageMetadata("錯題重練","重新練習答錯、多次嘗試或看過答案的題目。","/practice/review");
export default function ReviewPage(){return <main className="standard-page"><header className="page-hero"><p className="eyebrow">Review queue</p><h1>錯題重練</h1><p>只保存題目狀態，不保存你貼入的測試文字。</p></header><ReviewPractice exercises={exercises}/></main>}
