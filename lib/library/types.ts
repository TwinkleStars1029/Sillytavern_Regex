export const exampleCategories = ["hide-remove","tags","cards","variables","interaction","output-systems"] as const;
export type ExampleCategory = typeof exampleCategories[number];
export const glossaryCategories = [
  { id: "regex", label: "Regex 語法與觀念" },
  { id: "programming-data", label: "程式與資料概念" },
  { id: "sillytavern", label: "SillyTavern 功能與設定" },
] as const;
export type GlossaryCategory = (typeof glossaryCategories)[number]["id"];
export const glossaryCategoryLabels: ReadonlyMap<GlossaryCategory, string> = new Map(glossaryCategories.map((category) => [category.id, category.label]));
export type LibraryDifficulty = "basic"|"intermediate"|"advanced";
export interface PipelineStep { id:string; title:string; purpose:string; find:string; flags:string; replace:string; sampleInput:string; expectedOutput:string; }
export interface CheatsheetItem { id:string; slug:string; title:string; stage:"beginner"|"intermediate"|"applied"; lessonIds:string[]; kind:"rule"|"guide"; description:string; find:string; flags:string; replace:string; sampleInput:string; expectedOutput:string; tags:string[]; exampleSlug?:string; warnings:string[]; status:"published"|"draft"; }
export interface ExampleItem { id:string; slug:string; title:string; summary:string; scenario:string; category:ExampleCategory; difficulty:LibraryDifficulty; lessonIds:string[]; tags:string[]; functions:string[]; find:string; flags:string; replace:string; sampleInput:string; expectedOutput:string; affects:string; ephemerality:string; order:string; breakdown:string[]; failures:string[]; warnings:string[]; usesHtml:boolean; pipelineSteps?:PipelineStep[]; pipelineInput?:string; pipelineExpectedOutput?:string; status:"published"|"draft"; }
export interface GlossaryItem { id:string; termEn:string; termZh:string; aliases:string[]; category:GlossaryCategory; definition:string; syntax:string; lessonIds:string[]; exampleSlugs:string[]; status:"published"|"draft"; }
