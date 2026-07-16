import type { Metadata } from "next";
import { ExerciseSection } from "@/components/exercise/ExerciseSection";
import { exercises } from "@/lib/content/exercises";
import { pageMetadata } from "@/lib/metadata";
export const metadata:Metadata=pageMetadata("綜合挑戰","初階、中階、應用與全課程 Regex 綜合題。","/practice/challenges");
export default function ChallengesPage(){const challenges=exercises.filter((item)=>item.collection==="challenge");return <main className="standard-page"><header className="page-hero"><p className="eyebrow">Challenges</p><h1>三階段綜合挑戰</h1><p>每題結合多個觀念，並非章末題直接複製。</p></header>{(["beginner","intermediate","applied"] as const).map((stage)=><section id={stage} key={stage}><h2>{stage}</h2><ExerciseSection exercises={challenges.filter((item)=>item.stage===stage&&item.id!=="challenge-final-01")}/></section>)}<section id="final"><h2>可選總挑戰</h2><ExerciseSection exercises={challenges.filter((item)=>item.id==="challenge-final-01")}/></section></main>}
