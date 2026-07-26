import type { ReactNode } from "react";
import type { Exercise } from "@/lib/grading/types";
import type { RegexExecutionResponse, RegexMatch } from "@/lib/regex/types";
import type { ExerciseExplanationModel, ExplanationField } from "@/lib/explanations/build-exercise-explanation";

function FieldList({ fields, compact = false }: { fields: ExplanationField[]; compact?: boolean }) {
  return <dl className={`explanation-fields${compact ? " explanation-fields-compact" : ""}`}>{fields.map((field) => <div key={field.label}><dt>{field.label}</dt><dd>{field.orderedValues ? <ol>{field.orderedValues.map((value, index) => <li key={`${index}-${value}`}>{value}</li>)}</ol> : <code>{field.value}</code>}</dd></div>)}</dl>;
}

function SectionTitle({ exercise, id, number, children }: { exercise: Exercise; id: string; number: number; children: ReactNode }) {
  const headingId = `${exercise.id}-${id}`;
  return <h4 className="explanation-section-title" id={headingId}><span className="explanation-section-number" aria-hidden="true">{number}</span>{children}</h4>;
}

function HighlightedInput({ input, matches }: { input: string; matches: RegexMatch[] }) {
  const content: ReactNode[] = [];
  let cursor = 0;
  for (const match of matches) {
    if (match.index < cursor) continue;
    content.push(input.slice(cursor, match.index));
    content.push(<mark key={`${match.number}-${match.index}`}><span className="sr-only">匹配 {match.number}：</span>{match.text || "空字串"}</mark>);
    cursor = match.end;
  }
  content.push(input.slice(cursor));
  return <pre className="explanation-text">{content}</pre>;
}

function RunError({ result }: { result: RegexExecutionResponse }) {
  return result.ok ? null : <p className="explanation-error">無法執行：{result.error.message}</p>;
}

function FindResult({ input, result }: { input: string; result?: RegexExecutionResponse }) {
  if (!result) return <p>這個題型沒有可執行的 Pattern。</p>;
  if (!result.ok) return <RunError result={result} />;
  return <><HighlightedInput input={input} matches={result.matches} /><p>匹配數量：<strong>{result.matches.length}</strong></p></>;
}

function DifferenceText({ value, start, end, tone }: { value: string; start: number; end: number; tone: "before" | "after" }) {
  if (start === end) return <>{value || "（空字串）"}</>;
  return <>{value.slice(0, start)}<mark className={tone}>{value.slice(start, end) || "空字串"}</mark>{value.slice(end)}</>;
}

function differenceRange(before: string, after: string) {
  let prefix = 0;
  while (prefix < before.length && prefix < after.length && before[prefix] === after[prefix]) prefix += 1;
  let beforeEnd = before.length;
  let afterEnd = after.length;
  while (beforeEnd > prefix && afterEnd > prefix && before[beforeEnd - 1] === after[afterEnd - 1]) { beforeEnd -= 1; afterEnd -= 1; }
  return { prefix, beforeEnd, afterEnd };
}

function ReplaceResult({ input, result }: { input: string; result?: RegexExecutionResponse }) {
  if (!result) return <p>這個題型沒有可執行的 Pattern。</p>;
  if (!result.ok) return <RunError result={result} />;
  const output = result.replacement ?? "";
  const { prefix, beforeEnd, afterEnd } = differenceRange(input, output);
  return <div className="explanation-transform"><div className="explanation-transform-card"><span>替換前</span><p><DifferenceText value={input} start={prefix} end={beforeEnd} tone="before" /></p></div><span className="explanation-arrow" aria-hidden="true">→</span><div className="explanation-transform-card"><span>替換後</span><p><DifferenceText value={output} start={prefix} end={afterEnd} tone="after" /></p></div></div>;
}

function CaptureGroupResult({ input, result }: { input: string; result?: RegexExecutionResponse }) {
  if (!result) return <p>沒有可執行的捕捉組範例。</p>;
  if (!result.ok) return <RunError result={result} />;
  const match = result.matches[0];
  return <><HighlightedInput input={input} matches={result.matches} />{match ? <dl className="capture-comparison"><div><dt>完整匹配</dt><dd><code>{match.text}</code></dd></div>{match.groups.map((group) => <div key={group.number}><dt>${group.number}</dt><dd><code>{group.value ?? "（未捕捉）"}</code></dd></div>)}</dl> : <p>沒有匹配，因此沒有捕捉組內容。</p>}</>;
}

function ChoiceResult({ exercise, model }: ExplanationContentProps) {
  const expectedId = model.scenario?.expectedChoiceId;
  const expected = exercise.choices?.find((choice) => choice.id === expectedId)?.label;
  return <div className="explanation-evidence"><p><strong>題目證據：</strong>{model.scenario?.label ?? exercise.prompt}</p>{expected && <p><strong>對應選項：</strong>{expected}</p>}</div>;
}

function OrderingResult({ model }: ExplanationContentProps) {
  const values = model.fields.find((field) => field.orderedValues)?.orderedValues ?? [];
  return <ol className="explanation-flow">{values.map((value, index) => <li key={`${index}-${value}`}>{value}</li>)}</ol>;
}

function OpenDesignResult({ exercise, model }: ExplanationContentProps) {
  return <><p className="answer-uniqueness">答案不唯一；以下只驗證這個參考方案。</p><ul>{exercise.requirements.map((requirement) => <li key={requirement.id}>{requirement.label}</li>)}{model.scenario && <li>示範情境：{model.scenario.label}</li>}</ul>{model.referenceRun ? <ReplaceResult input={model.input} result={model.referenceRun} /> : <p>此題以設計說明的完整度與題目條件進行檢核，不執行 Regex。</p>}</>;
}

type ExplanationContentProps = { exercise: Exercise; model: ExerciseExplanationModel };
function FindContent({ model }: ExplanationContentProps) { return <FindResult input={model.input} result={model.referenceRun} />; }
function ReplaceContent({ model }: ExplanationContentProps) { return <ReplaceResult input={model.input} result={model.referenceRun} />; }
function FlagsContent({ model }: ExplanationContentProps) { return <div className="explanation-comparison"><div><strong>未使用必要 flag</strong><FindResult input={model.input} result={model.wrongRun} /></div><div><strong>使用必要 flag</strong><FindResult input={model.input} result={model.referenceRun} /></div></div>; }
function PredictMatchContent({ model }: ExplanationContentProps) { return <FindResult input={model.input} result={model.predictionRun} />; }
function PredictGroupsContent({ model }: ExplanationContentProps) { return <CaptureGroupResult input={model.input} result={model.predictionRun} />; }
function FixRegexContent({ model }: ExplanationContentProps) { return <div className="explanation-comparison"><div><strong>修正前</strong><FindResult input={model.input} result={model.wrongRun} /></div><div><strong>修正後</strong><FindResult input={model.input} result={model.referenceRun} /></div></div>; }

function ResultForType(props: ExplanationContentProps) {
  switch (props.exercise.type) {
    case "regex-find": return <FindContent {...props} />;
    case "regex-replace": return <ReplaceContent {...props} />;
    case "flags": return <FlagsContent {...props} />;
    case "predict-match": return <PredictMatchContent {...props} />;
    case "predict-groups": return <PredictGroupsContent {...props} />;
    case "fix-regex": return <FixRegexContent {...props} />;
    case "multiple-choice": return <ChoiceResult {...props} />;
    case "open-design": return <OpenDesignResult {...props} />;
    case "ordering": return <OrderingResult {...props} />;
  }
}

function WrongResult({ exercise, model }: ExplanationContentProps) {
  if (exercise.type === "regex-replace" || exercise.type === "open-design") return <ReplaceResult input={model.input} result={model.wrongRun} />;
  if (["regex-find", "flags", "fix-regex"].includes(exercise.type)) return <FindResult input={model.input} result={model.wrongRun} />;
  return null;
}

export function ExerciseExplanation({ exercise, model }: ExplanationContentProps) {
  return <div className="exercise-explanation reference-body">
    <section className="explanation-section" aria-labelledby={`${exercise.id}-reference`}><SectionTitle exercise={exercise} id="reference" number={1}>{model.heading}</SectionTitle><FieldList fields={model.fields} />{model.alternativeAnswerNote && <p className="answer-uniqueness">{model.alternativeAnswerNote}</p>}</section>
    <section className="explanation-section" aria-labelledby={`${exercise.id}-result`}><SectionTitle exercise={exercise} id="result" number={2}>實際變化</SectionTitle>{model.scenario && <p className="featured-scenario">示範情境：{model.scenario.label}</p>}<ResultForType exercise={exercise} model={model} /></section>
    <section className="explanation-section" aria-labelledby={`${exercise.id}-why`}><SectionTitle exercise={exercise} id="why" number={3}>為什麼這樣寫？</SectionTitle><ol className="explanation-reason-list">{model.steps.map((step, index) => <li key={`${index}-${step}`}>{step}</li>)}</ol></section>
    <section className="explanation-section" aria-labelledby={`${exercise.id}-mistake`}><SectionTitle exercise={exercise} id="mistake" number={4}>常見錯誤</SectionTitle><div className="common-mistake"><FieldList fields={model.wrongFields} compact /><WrongResult exercise={exercise} model={model} /><p><strong>原因：</strong>{model.commonMistakeReason}</p><p><strong>修正提示：</strong>{model.commonMistakeHint}</p></div></section>
    {exercise.simulationNote && <p><small>{exercise.simulationNote}</small></p>}
  </div>;
}
