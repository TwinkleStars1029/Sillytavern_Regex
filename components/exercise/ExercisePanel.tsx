"use client";

import { useEffect, useRef, useState } from "react";
import { gradeExercise } from "@/lib/grading/grade-exercise";
import type { Exercise, ExerciseAnswer, GradeReport } from "@/lib/grading/types";
import { RegexWorkerClient } from "@/lib/regex/worker-client";
import { readLearningState, updateExerciseProgress, writeLearningState } from "@/lib/storage/progress-store";
import { useLearningState } from "@/lib/storage/use-learning-state";

const conceptual = new Set(["multiple-choice", "predict-match", "predict-groups", "ordering"]);
export function ExercisePanel({ exercise }: { exercise: Exercise }) {
  const [answer, setAnswer] = useState<ExerciseAnswer>({ ...exercise.starter });
  const [runMessage, setRunMessage] = useState("");
  const [report, setReport] = useState<GradeReport>();
  const [hintCount, setHintCount] = useState(0);
  const client = useRef<RegexWorkerClient | null>(null);
  const progress = useLearningState().exerciseProgress[exercise.id];
  useEffect(() => () => client.current?.dispose(), []);
  const getClient = () => client.current ??= new RegexWorkerClient(() => new Worker(new URL("../../workers/regex.worker.ts", import.meta.url), { type: "module", name: "exercise-regex" }));
  const update = (value: Parameters<typeof updateExerciseProgress>[2]) => {
    writeLearningState(window.localStorage, updateExerciseProgress(readLearningState(window.localStorage), exercise.id, { ...value, version: exercise.version }));
    window.dispatchEvent(new CustomEvent("learning-state-change"));
  };
  const set = (key: keyof ExerciseAnswer, value: string) => { setAnswer((current) => ({ ...current, [key]: value })); update({ started: true }); };
  const moveOrder = (from: number, to: number) => { if (to < 0 || to >= answer.ordering.length) return; const ordering = [...answer.ordering]; const [item] = ordering.splice(from, 1); ordering.splice(to, 0, item); setAnswer((current) => ({ ...current, ordering })); update({ started: true }); };
  async function run() {
    setReport(undefined);
    if (conceptual.has(exercise.type) || (exercise.type === "open-design" && !answer.pattern)) { setRunMessage("這一題是概念／設計／排序題，不需要執行 Regex；請直接檢查答案。"); return; }
    const result = await getClient().execute({ pattern: answer.pattern, flags: answer.flags, replacement: answer.replacement, input: exercise.starter.input });
    setRunMessage(result.ok ? `執行成功：找到 ${result.matches.length} 筆；輸出：${result.replacement || "（空字串）"}` : `執行失敗：${result.error.message}`);
  }
  async function grade() { const next = await gradeExercise(exercise, answer, (request) => getClient().execute(request)); setReport(next); update({ attempted: true, passed: next.passed }); }
  const showRegex = !conceptual.has(exercise.type) && !(exercise.type === "open-design" && !exercise.referenceAnswer.pattern);
  const showText = (conceptual.has(exercise.type) && exercise.type !== "multiple-choice") || exercise.type === "open-design";
  return <article className={`exercise-panel${progress?.passed ? " is-passed" : ""}`} id={exercise.id}>
    <header><div><span className="exercise-number">練習 {exercise.order}</span><h3>{exercise.title}</h3></div><div>{!exercise.answerUnique && <span className="answer-badge">答案不唯一</span>}{progress?.passed && <span className="passed-badge">已通過</span>}</div></header><p>{exercise.prompt}</p>
    {exercise.starter.input && <div className="exercise-input"><strong>測試文字</strong><pre>{exercise.starter.input}</pre></div>}
    {showRegex && <div className="exercise-fields"><label>Find / Pattern<input value={answer.pattern} onChange={(event) => set("pattern", event.target.value)} spellCheck={false} /></label><label>Flags<input value={answer.flags} onChange={(event) => set("flags", event.target.value)} spellCheck={false} /></label>{exercise.type === "regex-replace" || exercise.type === "open-design" ? <label>Replace<input value={answer.replacement} onChange={(event) => set("replacement", event.target.value)} spellCheck={false} /></label> : null}</div>}
    {exercise.type === "multiple-choice" && <fieldset className="exercise-choices"><legend>選擇答案</legend>{exercise.choices?.map((choice) => <label key={choice.id}><input type="radio" name={`${exercise.id}-choice`} checked={answer.choiceId === choice.id} onChange={() => set("choiceId", choice.id)} />{choice.label}</label>)}</fieldset>}
    {exercise.type === "ordering" && <ol className="ordering-list">{answer.ordering.map((id, index) => { const item = exercise.orderingItems?.find((choice) => choice.id === id); return <li key={id} draggable onDragStart={(event) => event.dataTransfer.setData("text/plain", String(index))} onDragOver={(event) => event.preventDefault()} onDrop={(event) => moveOrder(Number(event.dataTransfer.getData("text/plain")), index)}><span aria-hidden="true">☰</span><strong>{item?.label ?? id}</strong><button type="button" onClick={() => moveOrder(index, index - 1)} disabled={index === 0} aria-label={`上移 ${item?.label ?? id}`}>↑</button><button type="button" onClick={() => moveOrder(index, index + 1)} disabled={index === answer.ordering.length - 1} aria-label={`下移 ${item?.label ?? id}`}>↓</button></li>; })}</ol>}
    {showText && <label className="exercise-text">{exercise.type === "open-design" ? "設計說明" : "你的預測"}<textarea value={answer.text} onChange={(event) => set("text", event.target.value)} rows={4} /></label>}
    <div className="exercise-actions"><button type="button" className="button secondary" onClick={run}>執行</button><button type="button" className="button" onClick={grade}>檢查答案</button><button type="button" className="text-button" onClick={() => { setAnswer({ ...exercise.starter }); setRunMessage(""); setReport(undefined); }}>重設輸入</button></div>
    {runMessage && <p className="run-result" aria-live="polite">{runMessage}</p>}
    {report && <div className={`grade-result ${report.passed ? "pass" : "fail"}`} aria-live="polite"><strong>{report.passed ? "通過！" : report.timedOut ? "執行逾時" : "再試一次"}</strong><p>公開測試 {report.publicPassed}/{report.publicTotal}；隱藏測試 {report.hiddenPassed}/{report.hiddenTotal}</p>{report.errors.map((error) => <p key={error}>{error}</p>)}{report.cases.filter((item) => item.visibility === "public" && !item.passed && item.reason).map((item) => <p key={item.id}>{item.reason}</p>)}</div>}
    <div className="hint-box"><button type="button" className="text-button" disabled={hintCount >= exercise.hints.length} onClick={() => setHintCount((count) => Math.min(count + 1, exercise.hints.length))}>{hintCount ? "再看一個提示" : "需要提示？"}</button>{exercise.hints.slice(0, hintCount).map((hint, index) => <p key={`${index}-${hint}`}>提示 {index + 1}：{hint}</p>)}</div>
    <details className="reference-answer" onToggle={(event) => { if (event.currentTarget.open) update({ revealedAnswer: true }); }}><summary>參考答案與解說</summary>{exercise.referenceAnswer.pattern && <code>/{exercise.referenceAnswer.pattern}/{exercise.referenceAnswer.flags}</code>}{exercise.referenceAnswer.replacement && <pre>Replace: {exercise.referenceAnswer.replacement}</pre>}{exercise.referenceAnswer.choiceId && <p>選項：{exercise.choices?.find((choice) => choice.id === exercise.referenceAnswer.choiceId)?.label}</p>}{exercise.referenceAnswer.ordering.length > 0 && <ol>{exercise.referenceAnswer.ordering.map((id) => <li key={id}>{exercise.orderingItems?.find((item) => item.id === id)?.label ?? id}</li>)}</ol>}{exercise.referenceAnswer.text && <p>{exercise.referenceAnswer.text}</p>}<p>{exercise.explanation}</p>{exercise.simulationNote && <p><small>{exercise.simulationNote}</small></p>}</details>
    <small className="attempt-count">作答 {progress?.attempts ?? 0} 次{progress?.revealedAnswer ? " · 已看參考答案" : ""}</small>
  </article>;
}
