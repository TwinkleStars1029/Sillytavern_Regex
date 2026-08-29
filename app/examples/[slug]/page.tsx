import type { Metadata } from "next";
import { absoluteSiteUrl } from "@/lib/site";
import Link from "@/components/common/BaseLink";
import { notFound } from "next/navigation";
import { RuleBlock } from "@/components/library/RuleBlock";
import { exampleItems } from "@/content/examples/index";
import { glossaryItems } from "@/content/glossary/index";
import { getLessons } from "@/lib/content/loader";
type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return exampleItems.map(({slug})=>({slug}))}
export async function generateMetadata({params}:Props):Promise<Metadata>{const {slug}=await params;const item=exampleItems.find((x)=>x.slug===slug);const url=absoluteSiteUrl(`/examples/${slug}`);return item?{title:item.title,description:item.summary,alternates:{canonical:url},openGraph:{title:item.title,description:item.summary,url}}:{}}
export default async function ExamplePage({params}:Props){
 const {slug}=await params;
 const item=exampleItems.find((x)=>x.slug===slug);if(!item)notFound();
 const lessonById=new Map(getLessons().map((lesson)=>[lesson.id,lesson]));
 const terms=glossaryItems.filter((term)=>term.exampleSlugs.includes(item.slug));
 const setupHref=item.functions.includes("world-info-key")?"/sillytavern/world-info":"/sillytavern/regex";
 return <main className="standard-page example-detail">
  <header className="page-hero"><p className="eyebrow">{item.category} · {item.difficulty}</p><h1>{item.title}</h1><p>{item.summary}</p><Link href="/examples">← 返回案例庫</Link></header>
  <section><h2>使用情境</h2><p>{item.scenario}</p><p><strong>對應課程：</strong>{item.lessonIds.map((id)=><Link key={id} href={`/learn/${lessonById.get(id)?.slug}`}>{lessonById.get(id)?.title??id}</Link>)}</p>{terms.length>0&&<p><strong>相關術語：</strong>{terms.map((term)=><Link key={term.id} href={`/glossary#${term.id}`}>{term.termZh}（{term.termEn}）</Link>)}</p>}</section>
  {item.pipelineSteps?.length ? <>
   <section><h2>完整 {item.pipelineSteps.length} 步管線</h2><p>每一條 script 都只負責一種結構。請依相依關係建立，逐條使用 Test Mode 或 Playground 驗證，不要合併成一條難以維護的巨型 Regex。</p>{item.pipelineSteps.map((step)=><article className="pipeline-step" key={step.id}><h3>{step.title}</h3><p>{step.purpose}</p><RuleBlock find={step.find} flags={step.flags} replace={step.replace} input={step.sampleInput}/><details><summary>查看這一步的測試結果</summary><div className="sample-compare"><div><h4>測試輸入</h4><pre>{step.sampleInput}</pre></div><div><h4>預期輸出</h4><pre>{step.expectedOutput}</pre></div></div></details></article>)}</section>
   <section className="sample-compare"><div><h2>完整 AI 輸入</h2><pre>{item.pipelineInput}</pre></div><div><h2>{item.pipelineSteps?.length ?? 0} 步執行後</h2><pre>{item.pipelineExpectedOutput}</pre></div></section>
  </> : <>
   <section><h2>規則</h2><RuleBlock find={item.find} flags={item.flags} replace={item.replace} input={item.sampleInput}/></section>
   <section className="sample-compare"><div><h2>原始輸入</h2><pre>{item.sampleInput}</pre></div><div><h2>預期結果</h2><pre>{item.expectedOutput}</pre></div></section>
  </>}
  <section><h2>規則拆解</h2><ul>{item.breakdown.map((x)=><li key={x}>{x}</li>)}</ul><h2>SillyTavern 設定建議</h2><dl><dt>Affects</dt><dd>{item.affects}</dd><dt>Ephemerality</dt><dd>{item.ephemerality}</dd><dt>執行順序</dt><dd>{item.order}</dd></dl><p><Link href={setupHref}>查看完整設定指南</Link></p><h2>常見失敗格式</h2><ul>{item.failures.map((x)=><li key={x}>{x}</li>)}</ul><h2>風險與限制</h2><ul>{item.warnings.map((x)=><li key={x}>{x}</li>)}</ul></section>
 </main>
}
