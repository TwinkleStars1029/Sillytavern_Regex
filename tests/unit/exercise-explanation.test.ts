import assert from "node:assert/strict";
import test from "node:test";
import { exercises } from "../../content/exercises/index.ts";
import { buildExerciseExplanation } from "../../lib/explanations/build-exercise-explanation.ts";
import { trustedReferenceRunner } from "../../lib/grading/reference-runner.ts";

const byId = (id: string) => exercises.find((exercise) => exercise.id === id)!;

test("nine-type calibration batch has complete authored guides", () => {
  for (const id of ["l01-e01", "l01-e02", "l01-e03", "l02-e02", "l02-e05", "l04-e01", "l05-e02", "l05-e05", "l11-e03"]) {
    const guide = byId(id).explanationGuide;
    assert.ok(guide, id);
    assert.ok(guide.steps.length >= 2 && guide.steps.length <= 4, id);
    assert.ok(guide.commonMistakeReason.trim(), id);
    assert.ok(guide.commonMistakeHint.trim(), id);
  }
});

test("explanation models reproduce the reference and common mistake results", async () => {
  const find = await buildExerciseExplanation(byId("l01-e01"), trustedReferenceRunner);
  assert.equal(find.referenceRun?.ok && find.referenceRun.matches.length, 2);
  assert.equal(find.wrongRun?.ok && find.wrongRun.matches.length, 1);

  const replace = await buildExerciseExplanation(byId("l01-e02"), trustedReferenceRunner);
  assert.equal(replace.referenceRun?.ok && replace.referenceRun.replacement, "春野小櫻皺起眉頭。");
  assert.equal(replace.wrongRun?.ok && replace.wrongRun.replacement, "小櫻皺起眉頭。");

  const prediction = await buildExerciseExplanation(byId("l01-e03"), trustedReferenceRunner);
  assert.equal(prediction.predictionRun?.ok && prediction.predictionRun.matches.length, 1);

  const choice = await buildExerciseExplanation(byId("l02-e02"), trustedReferenceRunner);
  assert.equal(choice.scenario?.expectedChoiceId, "chars");

  const fixed = await buildExerciseExplanation(byId("l02-e05"), trustedReferenceRunner);
  assert.equal(fixed.referenceRun?.ok && fixed.referenceRun.matches.length, 1);
  assert.equal(fixed.wrongRun?.ok && fixed.wrongRun.matches.length, 9);

  const groups = await buildExerciseExplanation(byId("l04-e01"), trustedReferenceRunner);
  assert.equal(groups.predictionRun?.ok && groups.predictionRun.matches[0]?.groups[0]?.value, "佐助");

  const design = await buildExerciseExplanation(byId("l05-e02"), trustedReferenceRunner);
  assert.equal(design.referenceRun?.ok && design.referenceRun.replacement, "");
  assert.equal(design.wrongRun?.ok && design.wrongRun.replacement, design.input);

  const flags = await buildExerciseExplanation(byId("l05-e05"), trustedReferenceRunner);
  assert.equal(flags.referenceRun?.ok && flags.referenceRun.matches.length, 1);
  assert.equal(flags.wrongRun?.ok && flags.wrongRun.matches.length, 0);

  const ordering = await buildExerciseExplanation(byId("l11-e03"), trustedReferenceRunner);
  assert.deepEqual(ordering.fields[0].orderedValues, ["完整 <thinking>…</thinking>", "缺尾標籤，停在正文前", "渲染 story 正文"]);
});

test("reference heading reflects answer uniqueness", async () => {
  assert.equal((await buildExerciseExplanation(byId("l01-e01"), trustedReferenceRunner)).heading, "參考解法");
  assert.equal((await buildExerciseExplanation(byId("l02-e02"), trustedReferenceRunner)).heading, "正確答案");
});

test("lesson 2–3 content batch reproduces its teaching evidence", async () => {
  const ids = ["l02-e01", "l02-e03", "l02-e04", "l03-e01", "l03-e02", "l03-e03", "l03-e04", "l03-e05"];
  for (const id of ids) assert.ok(byId(id).explanationGuide, id);

  const escapedTag = await buildExerciseExplanation(byId("l02-e01"), trustedReferenceRunner);
  assert.equal(escapedTag.referenceRun?.ok && escapedTag.referenceRun.matches[0]?.text, "[metacognition]");
  assert.equal(escapedTag.wrongRun?.ok && escapedTag.wrongRun.matches[0]?.text, "m");

  const openingTag = await buildExerciseExplanation(byId("l02-e03"), trustedReferenceRunner);
  assert.equal(openingTag.referenceRun?.ok && openingTag.referenceRun.matches[0]?.text, "<UpdateVariable>");
  assert.equal(openingTag.wrongRun?.ok && openingTag.wrongRun.matches[0]?.text, "</UpdateVariable>");

  const literalDot = await buildExerciseExplanation(byId("l02-e04"), trustedReferenceRunner);
  assert.equal(literalDot.predictionRun?.ok && literalDot.predictionRun.matches.length, 2);

  const anyCharacter = await buildExerciseExplanation(byId("l03-e01"), trustedReferenceRunner);
  assert.equal(anyCharacter.predictionRun?.ok && anyCharacter.predictionRun.matches.length, 11);

  const namedMatches = await buildExerciseExplanation(byId("l03-e02"), trustedReferenceRunner);
  assert.deepEqual(namedMatches.predictionRun?.ok && namedMatches.predictionRun.matches.map((match) => match.text), ["歧墨", "歧路", "歧視"]);

  const greedy = await buildExerciseExplanation(byId("l03-e03"), trustedReferenceRunner);
  assert.equal(greedy.predictionRun?.ok && greedy.predictionRun.matches[0]?.text, greedy.input);

  const twoCharacters = await buildExerciseExplanation(byId("l03-e04"), trustedReferenceRunner);
  assert.deepEqual(twoCharacters.referenceRun?.ok && twoCharacters.referenceRun.matches.map((match) => match.text), ["鳴人", "鳴叫", "鳴響"]);
  assert.deepEqual(twoCharacters.wrongRun?.ok && twoCharacters.wrongRun.matches.map((match) => match.text), ["鳴", "鳴", "鳴"]);

  const quantifierChoice = await buildExerciseExplanation(byId("l03-e05"), trustedReferenceRunner);
  assert.equal(quantifierChoice.scenario?.expectedChoiceId, "correct");
});

test("lesson 3–4 content batch reproduces multiline and capture evidence", async () => {
  const ids = ["l03-e06", "l03-e07", "l03-e08", "l04-e02", "l04-e03", "l04-e04", "l04-e05", "l04-e06"];
  for (const id of ids) assert.ok(byId(id).explanationGuide, id);

  const singleLine = await buildExerciseExplanation(byId("l03-e06"), trustedReferenceRunner);
  assert.equal(singleLine.referenceRun?.ok && singleLine.referenceRun.matches[0]?.text, singleLine.input);
  assert.equal(singleLine.wrongRun?.ok && singleLine.wrongRun.matches.length, 0);

  const multiline = await buildExerciseExplanation(byId("l03-e07"), trustedReferenceRunner);
  assert.equal(multiline.referenceRun?.ok && multiline.referenceRun.matches.length, 1);
  assert.equal(multiline.wrongRun?.ok && multiline.wrongRun.matches.length, 0);

  const lineBoundary = await buildExerciseExplanation(byId("l03-e08"), trustedReferenceRunner);
  assert.deepEqual(lineBoundary.referenceRun?.ok && lineBoundary.referenceRun.matches.map((match) => match.text), ["歧墨"]);
  assert.deepEqual(lineBoundary.wrongRun?.ok && lineBoundary.wrongRun.matches.map((match) => match.text), ["歧", "歧墨"]);

  const storyBox = await buildExerciseExplanation(byId("l04-e02"), trustedReferenceRunner);
  assert.equal(storyBox.referenceRun?.ok && storyBox.referenceRun.replacement, "<div class=\"story-box\">歧墨站在窗邊。</div>");
  assert.equal(storyBox.wrongRun?.ok && storyBox.wrongRun.replacement, "<div class=\"story-box\">$1</div>");

  const groups = await buildExerciseExplanation(byId("l04-e03"), trustedReferenceRunner);
  assert.deepEqual(groups.predictionRun?.ok && groups.predictionRun.matches[0]?.groups.map((group) => group.value), ["地點", "南街"]);

  const dialogue = await buildExerciseExplanation(byId("l04-e04"), trustedReferenceRunner);
  assert.equal(dialogue.wrongRun?.ok && dialogue.wrongRun.replacement, "<p><b>我不想再等了。</b>：千渟</p>");

  const typedGroups = await buildExerciseExplanation(byId("l04-e05"), trustedReferenceRunner);
  assert.deepEqual(typedGroups.predictionRun?.ok && typedGroups.predictionRun.matches[0]?.groups.map((group) => group.value), ["回憶", "佐助想起了小時候。"]);

  const typedCard = await buildExerciseExplanation(byId("l04-e06"), trustedReferenceRunner);
  assert.equal(typedCard.wrongRun?.ok && typedCard.wrongRun.replacement, "<div class=\"story-box\" data-type=\"佐助想起了小時候。\">回憶</div>");
});

test("lesson 4–5 content batch reproduces replacement and platform evidence", async () => {
  const ids = ["l04-e07", "l04-e08", "l04-e09", "l04-e10", "l05-e01", "l05-e03", "l05-e04", "l05-e06"];
  for (const id of ids) assert.ok(byId(id).explanationGuide, id);

  const missingCapture = await buildExerciseExplanation(byId("l04-e07"), trustedReferenceRunner);
  assert.equal(missingCapture.referenceRun?.ok && missingCapture.referenceRun.replacement, "<div class=\"think\">其實很想追上去。</div>");
  assert.equal(missingCapture.wrongRun?.ok && missingCapture.wrongRun.replacement, "<div class=\"think\">$1</div>");

  const emptyCapture = await buildExerciseExplanation(byId("l04-e08"), trustedReferenceRunner);
  assert.equal(emptyCapture.referenceRun?.ok && emptyCapture.referenceRun.matches[0]?.groups[0]?.value, "佐助");
  assert.equal(emptyCapture.wrongRun?.ok && emptyCapture.wrongRun.matches.length, 0);

  const tokenChoice = await buildExerciseExplanation(byId("l04-e09"), trustedReferenceRunner);
  assert.equal(tokenChoice.scenario?.expectedChoiceId, "correct");

  const affair = await buildExerciseExplanation(byId("l04-e10"), trustedReferenceRunner);
  assert.equal(affair.wrongRun?.ok && affair.wrongRun.replacement, "<div class=\"affair-card affair-歧墨帶人去了南街。\">收帳</div>");

  const storyCard = await buildExerciseExplanation(byId("l05-e01"), trustedReferenceRunner);
  assert.equal(storyCard.wrongRun?.ok && storyCard.wrongRun.replacement, storyCard.input);

  const boldName = await buildExerciseExplanation(byId("l05-e03"), trustedReferenceRunner);
  assert.equal(boldName.wrongRun?.ok && boldName.wrongRun.replacement, "<b>$1</b>");

  const affects = await buildExerciseExplanation(byId("l05-e04"), trustedReferenceRunner);
  assert.equal(affects.scenario?.expectedChoiceId, "ai-response");

  const mood = await buildExerciseExplanation(byId("l05-e06"), trustedReferenceRunner);
  assert.equal(mood.referenceRun?.ok && mood.referenceRun.replacement, "<div class=\"mood-card\">佐助此刻很煩躁。</div>");
  assert.equal(mood.wrongRun?.ok && mood.wrongRun.replacement, "<div>$1</div>");
});

test("lesson 5–7 content batch reproduces lazy, alternation and backreference evidence", async () => {
  const ids = ["l05-e07", "l06-e01", "l06-e02", "l06-e03", "l06-e04", "l06-e05", "l07-e01", "l07-e02"];
  for (const id of ids) assert.ok(byId(id).explanationGuide, id);

  const processFlow = await buildExerciseExplanation(byId("l05-e07"), trustedReferenceRunner);
  assert.deepEqual(processFlow.fields.map((field) => field.label), ["設計說明"]);
  assert.equal(processFlow.referenceRun, undefined);

  const separateStories = await buildExerciseExplanation(byId("l06-e01"), trustedReferenceRunner);
  assert.equal(separateStories.referenceRun?.ok && separateStories.referenceRun.matches.length, 2);
  assert.equal(separateStories.wrongRun?.ok && separateStories.wrongRun.matches.length, 1);

  const deleteThinking = await buildExerciseExplanation(byId("l06-e02"), trustedReferenceRunner);
  assert.equal(deleteThinking.referenceRun?.ok && deleteThinking.referenceRun.replacement, "中間");
  assert.equal(deleteThinking.wrongRun?.ok && deleteThinking.wrongRun.replacement, "");

  const updateVariable = await buildExerciseExplanation(byId("l06-e03"), trustedReferenceRunner);
  assert.equal(updateVariable.referenceRun?.ok && updateVariable.referenceRun.matches.length, 1);
  assert.equal(updateVariable.wrongRun?.ok && updateVariable.wrongRun.matches.length, 0);

  const greedyChoice = await buildExerciseExplanation(byId("l06-e04"), trustedReferenceRunner);
  assert.equal(greedyChoice.scenario?.expectedChoiceId, "greedy");

  const affairCard = await buildExerciseExplanation(byId("l06-e05"), trustedReferenceRunner);
  assert.equal(affairCard.wrongRun?.ok && affairCard.wrongRun.replacement, "<div class=\"affair-card\">$1</div>");

  const bracketTags = await buildExerciseExplanation(byId("l07-e01"), trustedReferenceRunner);
  assert.deepEqual(bracketTags.referenceRun?.ok && bracketTags.referenceRun.matches.map((match) => match.text), ["[metacognition]", "[love_qkll]"]);
  assert.deepEqual(bracketTags.wrongRun?.ok && bracketTags.wrongRun.matches.map((match) => match.text), ["[metacognition", "love_qkll]"]);

  const sharedCard = await buildExerciseExplanation(byId("l07-e02"), trustedReferenceRunner);
  assert.equal(sharedCard.referenceRun?.ok && sharedCard.referenceRun.replacement, "<article>台詞</article>");
  assert.notEqual(sharedCard.wrongRun?.ok && sharedCard.wrongRun.replacement, "<article>台詞</article>");
});

test("lesson 7–8 content batch reproduces tag, whitespace and structure evidence", async () => {
  const ids = ["l07-e03", "l07-e04", "l07-e05", "l08-e01", "l08-e02", "l08-e03", "l08-e04", "l08-e05"];
  for (const id of ids) assert.ok(byId(id).explanationGuide, id);

  const removeTags = await buildExerciseExplanation(byId("l07-e03"), trustedReferenceRunner);
  assert.equal(removeTags.referenceRun?.ok && removeTags.referenceRun.replacement, "保留我");
  assert.equal(removeTags.wrongRun?.ok && removeTags.wrongRun.replacement, "");

  const groupPositions = await buildExerciseExplanation(byId("l07-e04"), trustedReferenceRunner);
  assert.deepEqual(groupPositions.predictionRun?.ok && groupPositions.predictionRun.matches[0]?.groups.map((group) => group.value), ["story", "正文"]);

  const alternation = await buildExerciseExplanation(byId("l07-e05"), trustedReferenceRunner);
  assert.deepEqual(alternation.referenceRun?.ok && alternation.referenceRun.matches.map((match) => match.text), ["<story>", "<content>"]);
  assert.deepEqual(alternation.wrongRun?.ok && alternation.wrongRun.matches.map((match) => match.text), ["<story", "content>"]);

  const multilineStory = await buildExerciseExplanation(byId("l08-e01"), trustedReferenceRunner);
  assert.equal(multilineStory.referenceRun?.ok && multilineStory.referenceRun.matches.length, 1);
  assert.equal(multilineStory.wrongRun?.ok && multilineStory.wrongRun.matches.length, 0);

  const adjacentTags = await buildExerciseExplanation(byId("l08-e02"), trustedReferenceRunner);
  assert.equal(adjacentTags.referenceRun?.ok && adjacentTags.referenceRun.matches.length, 1);
  assert.equal(adjacentTags.wrongRun?.ok && adjacentTags.wrongRun.matches.length, 0);

  const updateBlock = await buildExerciseExplanation(byId("l08-e03"), trustedReferenceRunner);
  assert.deepEqual(updateBlock.referenceRun?.ok && updateBlock.referenceRun.matches[0]?.groups.map((group) => group.value), ["A\nB", "[1]"]);
  assert.equal(updateBlock.wrongRun?.ok && updateBlock.wrongRun.matches.length, 0);

  const whitespaceChoice = await buildExerciseExplanation(byId("l08-e04"), trustedReferenceRunner);
  assert.equal(whitespaceChoice.scenario?.expectedChoiceId, "star");

  const portableNewline = await buildExerciseExplanation(byId("l08-e05"), trustedReferenceRunner);
  assert.equal(portableNewline.referenceRun?.ok && portableNewline.referenceRun.matches.length, 1);
  assert.equal(portableNewline.wrongRun?.ok && portableNewline.wrongRun.matches.length, 0);
});

test("lesson 9–10 content batch reproduces lookahead and flag evidence", async () => {
  const ids = ["l09-e01", "l09-e02", "l09-e03", "l09-e04", "l09-e05", "l10-e01", "l10-e02", "l10-e03", "l10-e04", "l10-e05"];
  for (const id of ids) assert.ok(byId(id).explanationGuide, id);

  const contentBoundary = await buildExerciseExplanation(byId("l09-e01"), trustedReferenceRunner);
  assert.equal(contentBoundary.referenceRun?.ok && contentBoundary.referenceRun.matches[0]?.text, "[metacognition]\n思考\n");
  assert.equal(contentBoundary.wrongRun?.ok && contentBoundary.wrongRun.matches[0]?.text, "[metacognition]\n思考\n<content>");

  const alternateStarts = await buildExerciseExplanation(byId("l09-e02"), trustedReferenceRunner);
  assert.equal(alternateStarts.referenceRun?.ok && alternateStarts.referenceRun.matches[0]?.text, "[love_qkll]秘密");
  assert.equal(alternateStarts.wrongRun?.ok && alternateStarts.wrongRun.matches[0]?.text, "love_qkll]秘密");

  const multipleStops = await buildExerciseExplanation(byId("l09-e03"), trustedReferenceRunner);
  assert.equal(multipleStops.referenceRun?.ok && multipleStops.referenceRun.matches[0]?.text, "[metacognition]A");
  assert.equal(multipleStops.wrongRun?.ok && multipleStops.wrongRun.matches[0]?.text, "[metacognition]A<story>");

  const characterName = await buildExerciseExplanation(byId("l09-e04"), trustedReferenceRunner);
  assert.equal(characterName.referenceRun?.ok && characterName.referenceRun.matches[0]?.text, "鳴人");
  assert.equal(characterName.wrongRun?.ok && characterName.wrongRun.matches[0]?.text, "鳴人：");

  const lookaheadChoice = await buildExerciseExplanation(byId("l09-e05"), trustedReferenceRunner);
  assert.equal(lookaheadChoice.scenario?.expectedChoiceId, "look");

  const replaceAll = await buildExerciseExplanation(byId("l10-e01"), trustedReferenceRunner);
  assert.equal(replaceAll.referenceRun?.ok && replaceAll.referenceRun.replacement, "宇智波佐助看向宇智波佐助的刀。");
  assert.equal(replaceAll.wrongRun?.ok && replaceAll.wrongRun.replacement, "宇智波佐助看向佐助的刀。");

  const ignoreCase = await buildExerciseExplanation(byId("l10-e02"), trustedReferenceRunner);
  assert.equal(ignoreCase.referenceRun?.ok && ignoreCase.referenceRun.matches.length, 1);
  assert.equal(ignoreCase.wrongRun?.ok && ignoreCase.wrongRun.matches.length, 0);

  const multilineAnchors = await buildExerciseExplanation(byId("l10-e03"), trustedReferenceRunner);
  assert.deepEqual(multilineAnchors.referenceRun?.ok && multilineAnchors.referenceRun.matches.map((match) => match.text), ["mood: calm", "mood: tense"]);
  assert.deepEqual(multilineAnchors.wrongRun?.ok && multilineAnchors.wrongRun.matches.map((match) => match.text), []);

  const dotAll = await buildExerciseExplanation(byId("l10-e04"), trustedReferenceRunner);
  assert.equal(dotAll.referenceRun?.ok && dotAll.referenceRun.replacement, "");
  assert.equal(dotAll.wrongRun?.ok && dotAll.wrongRun.replacement, "<thinking>A\nB</thinking>");

  const multilineChoice = await buildExerciseExplanation(byId("l10-e05"), trustedReferenceRunner);
  assert.equal(multilineChoice.scenario?.expectedChoiceId, "m");
});

test("lesson 11–12 content batch reproduces fallback and card evidence", async () => {
  const ids = ["l11-e01", "l11-e02", "l12-e01", "l12-e02", "l12-e03"];
  for (const id of ids) assert.ok(byId(id).explanationGuide, id);

  const completeThinking = await buildExerciseExplanation(byId("l11-e01"), trustedReferenceRunner);
  assert.equal(completeThinking.referenceRun?.ok && completeThinking.referenceRun.replacement, "<story>C</story>");
  assert.equal(completeThinking.wrongRun?.ok && completeThinking.wrongRun.replacement, completeThinking.input);

  const fallbackThinking = await buildExerciseExplanation(byId("l11-e02"), trustedReferenceRunner);
  assert.equal(fallbackThinking.referenceRun?.ok && fallbackThinking.referenceRun.matches[0]?.text, "<thinking>未閉合\n");
  assert.equal(fallbackThinking.wrongRun?.ok && fallbackThinking.wrongRun.matches.length, 0);

  const storyCard = await buildExerciseExplanation(byId("l12-e01"), trustedReferenceRunner);
  assert.equal(storyCard.referenceRun?.ok && storyCard.referenceRun.replacement, "<div class=\"story-card\"><div class=\"story-content\">第一行\n第二行</div></div>");
  assert.equal(storyCard.wrongRun?.ok && storyCard.wrongRun.replacement, storyCard.input);

  const sharedCard = await buildExerciseExplanation(byId("l12-e02"), trustedReferenceRunner);
  assert.equal(sharedCard.referenceRun?.ok && sharedCard.referenceRun.replacement, "<article>台詞</article>");
  assert.equal(sharedCard.wrongRun?.ok && sharedCard.wrongRun.replacement, "<article>\n  台詞\n</article>");

  const stylingLayer = await buildExerciseExplanation(byId("l12-e03"), trustedReferenceRunner);
  assert.equal(stylingLayer.scenario?.expectedChoiceId, "css");
});

test("lesson 13–15 content batch reproduces contracts, rendering and ordering evidence", async () => {
  const ids = ["l13-e01", "l13-e02", "l13-e03", "l14-e01", "l14-e02", "l14-e03", "l15-e01", "l15-e02", "l15-e03", "l15-e04"];
  for (const id of ids) assert.ok(byId(id).explanationGuide, id);

  const updateParts = await buildExerciseExplanation(byId("l13-e01"), trustedReferenceRunner);
  assert.deepEqual(updateParts.referenceRun?.ok && updateParts.referenceRun.matches[0]?.groups.map((group) => group.value), ["A\nB", "[{\"op\":\"add\"}]"]);
  assert.equal(updateParts.wrongRun?.ok && updateParts.wrongRun.matches.length, 0);

  const completeUpdate = await buildExerciseExplanation(byId("l13-e02"), trustedReferenceRunner);
  assert.equal(completeUpdate.referenceRun?.ok && completeUpdate.referenceRun.matches.length, 0);
  assert.equal(completeUpdate.wrongRun?.ok && completeUpdate.wrongRun.matches.length, 1);

  const patchBoundary = await buildExerciseExplanation(byId("l13-e03"), trustedReferenceRunner);
  assert.equal(patchBoundary.scenario?.expectedChoiceId, "no");

  const choiceCard = await buildExerciseExplanation(byId("l14-e01"), trustedReferenceRunner);
  assert.equal(choiceCard.referenceRun?.ok && choiceCard.referenceRun.replacement, "<div class=\"choice-card\"><div class=\"choice-label\">停下</div><div class=\"choice-content\">先觀察。\n不要追。</div></div>");
  assert.equal(choiceCard.wrongRun?.ok && choiceCard.wrongRun.matches.length, 0);

  assert.equal((await buildExerciseExplanation(byId("l14-e02"), trustedReferenceRunner)).scenario?.expectedChoiceId, "fragile");
  assert.equal((await buildExerciseExplanation(byId("l14-e03"), trustedReferenceRunner)).scenario?.expectedChoiceId, "other");

  const dependencyOrder = await buildExerciseExplanation(byId("l15-e01"), trustedReferenceRunner);
  assert.deepEqual(dependencyOrder.fields[0]?.orderedValues, ["清理完整 <thinking>…</thinking>", "處理缺尾標籤的 thinking fallback", "渲染內層 choice", "渲染外層 story"]);

  const idempotentStory = await buildExerciseExplanation(byId("l15-e02"), trustedReferenceRunner);
  assert.equal(idempotentStory.referenceRun?.ok && idempotentStory.referenceRun.replacement, "<div class=\"story-card\">舊正文</div>\n<div class=\"story-card\">新正文</div>\n<div class=\"story-card\">再一段</div>");
  assert.match(idempotentStory.wrongRun?.ok ? idempotentStory.wrongRun.replacement ?? "" : "", /<story>新正文<\/story>/);

  assert.equal((await buildExerciseExplanation(byId("l15-e03"), trustedReferenceRunner)).scenario?.expectedChoiceId, "complete");

  const capstone = await buildExerciseExplanation(byId("l15-e04"), trustedReferenceRunner);
  assert.deepEqual(capstone.fields.map((field) => field.label), ["設計說明"]);
  assert.equal(capstone.referenceRun, undefined);
});

test("challenge guides reproduce cumulative-course evidence", async () => {
  const ids = ["challenge-beginner-01", "challenge-intermediate-01", "challenge-applied-01", "challenge-final-01"];
  for (const id of ids) assert.ok(byId(id).explanationGuide, id);

  const beginner = await buildExerciseExplanation(byId("challenge-beginner-01"), trustedReferenceRunner);
  assert.equal(beginner.referenceRun?.ok && beginner.referenceRun.replacement, "<strong>佐助</strong>：走吧。<strong>鳴人</strong>：等等！");
  assert.notEqual(beginner.wrongRun?.ok && beginner.wrongRun.replacement, beginner.referenceRun?.ok && beginner.referenceRun.replacement);

  const intermediate = await buildExerciseExplanation(byId("challenge-intermediate-01"), trustedReferenceRunner);
  assert.equal(intermediate.referenceRun?.ok && intermediate.referenceRun.replacement, "<story>正文</story>");
  assert.notEqual(intermediate.wrongRun?.ok && intermediate.wrongRun.replacement, "<story>正文</story>");

  const applied = await buildExerciseExplanation(byId("challenge-applied-01"), trustedReferenceRunner);
  assert.equal(applied.referenceRun?.ok && applied.referenceRun.replacement, "<div class=\"choice-card\"><strong>觀察</strong><span>先看\n再決定</span></div>");
  assert.equal(applied.wrongRun?.ok && applied.wrongRun.matches.length, 0);

  const finalPipeline = await buildExerciseExplanation(byId("challenge-final-01"), trustedReferenceRunner);
  assert.deepEqual(finalPipeline.fields[0]?.orderedValues, ["正規化可預期的標籤格式", "先處理完整 thinking，再處理缺結尾 fallback", "將 story 內的 choice 轉為純顯示卡片", "將最外層 story/content 渲染成正文卡", "驗證後包裝 UpdateVariable 系統資訊"]);
});
