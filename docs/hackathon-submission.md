# Hackathon Submission Draft

This file is written in English so its content can be reused in the official submission form. Replace every bracketed item and complete the blocking checklist before submitting.

## Category

**Education**

## Project title

**Tavern Regex Interactive Classroom**

Before submission, confirm that the title and demo comply with any applicable third-party trademark rules. A more product-neutral alternative is **Regex Tavern: Interactive Pattern Learning**.

## One-line pitch

An interactive Traditional Chinese course that turns practical Regex learning into a safe read–try–test–review loop with immediate behavioral feedback.

## Short description

Tavern Regex Interactive Classroom helps Traditional Chinese learners move from copying fragile patterns to understanding and testing them. It combines 15 structured lessons with 77 in-page exercises, a safe Regex Playground, personalized review queues, 34 cheatsheet patterns, 12 worked examples, and a glossary.

Unlike tutorials that grade a learner by comparing one exact answer string, this project runs hidden behavioral tests. Different Regex solutions can pass when they produce the correct matches, captures, replacements, flags, and rule order. User-authored patterns run in an isolated Web Worker with strict timeout and size limits. Generated HTML is sanitized and rendered inside a sandboxed iframe with a dedicated CSP.

The result is a complete learning experience rather than a documentation site: learners read a concept, experiment immediately, receive actionable feedback, revisit weak areas, and track progress locally without creating an account or uploading private role-play content.

## Inspiration

Practical Regex learners often face a gap between abstract syntax references and the actual transformation they want to build. The original curriculum was written to explain those transformations in Traditional Chinese, but learners still had to leave the lesson, copy examples into another tool, and manually decide whether an answer was correct. This project closes that gap by placing a safe experiment and assessment loop directly inside every lesson.

## What it does

- Publishes 15 lessons in a three-stage path from basic matching to multi-rule output systems.
- Provides 77 behavior-graded exercises with hints, answer reveal, progress, and targeted review.
- Visualizes matches, capture groups, replacements, and sanitized HTML results.
- Includes a free-form Playground, examples, cheatsheets, challenges, a glossary, and device-local progress.
- Protects the interface from catastrophic backtracking and unsafe generated HTML.

## How it was built

The application uses TypeScript, React, Vinext, and a Cloudflare-compatible Sites build. Markdown curriculum content is normalized into validated typed records. Exercise answers are graded by running authored cases through a shared Regex engine. Arbitrary patterns execute in a dedicated worker that is terminated and rebuilt on timeout. HTML output passes through an allowlist sanitizer before entering a permissionless iframe with a dedicated Content Security Policy.

The release gate validates all 15 lessons, all 77 reference answers and wrong-answer fixtures, library content, internal links, accessibility requirements, security boundaries, bundle budgets, 37 routes, production rendering, smoke flows, and end-to-end learning navigation.

## How Codex and GPT-5.6 contributed

The creator supplied the curriculum, audience insight, learning progression, product requirements, and final decisions. Codex analyzed the source material and converted the idea into a seven-phase engineering plan. GPT-5.6 Terra implemented each phase inside Codex; the primary Codex agent independently inspected the changes, ran acceptance tests, diagnosed problems, and only then advanced to the next phase.

This collaboration was especially valuable for behavior-based grading, Web Worker timeout recovery, safe HTML preview, typed content migration, review-queue logic, and the comprehensive release gate. Codex also preserved the original authored curriculum while building a separate validated software layer around it.

Core Codex session ID: `019f5a08-3e5e-7471-9dca-af9adaedc5a0`

Submission preparation session ID: `019f6988-fa4d-79b3-a0dc-4e781ce9997d`

## Challenges

The hardest technical problem was safely executing arbitrary Regex. A malformed pattern can freeze the JavaScript event loop through catastrophic backtracking, so a normal `Promise.race` timeout is insufficient. The project runs Regex in a disposable worker; if execution exceeds the deadline, it terminates that worker and creates a clean replacement. Tests verify both the timeout and recovery path.

The second challenge was fair grading. Exact-string grading would reject valid alternative patterns, so the grader checks externally visible behavior across positive, negative, multiline, capture, replacement, flag, and ordering cases.

## Accomplishments

- A complete 15-lesson product rather than a single-feature proof of concept.
- 77 exercises whose correct and deliberately incorrect fixtures are validated automatically.
- A safety model that covers Regex denial of service, unsafe HTML, URL size/privacy, and corrupted local state.
- A one-command release gate with unit, security, smoke, route, content, accessibility, and E2E coverage.

## What is next

- Add optional English lesson translations while preserving the Traditional Chinese-first experience.
- Add import/export for device-local progress without introducing user accounts.
- Expand behavioral cases for additional real-world formatting failures.
- Conduct broader manual screen-reader and cross-browser testing.

## Judge testing instructions

Hosted URL: **[PUBLIC URL REQUIRED]**

No login or credentials should be required. Recommended flow:

1. Start at `/learn/introduction` and open Lesson 1.
2. Complete one embedded exercise.
3. Use `/playground` to inspect a match, capture, and replacement.
4. Load an item from `/examples` into the Playground.
5. Visit `/practice/review` to inspect targeted review behavior.

Local fallback:

```powershell
npm ci
npm run dev
```

Requirements: Node.js 22.13.0 or later and npm 10 or later.

## Demo video script (target: 2 minutes 40 seconds)

Use original screen recording and your own narration. Do not add copyrighted music, third-party logos, private data, or unlicensed visual assets.

### 0:00–0:15 — Problem and promise

**Visual:** Homepage, then the three learning stages.

**Narration:** “Regex is powerful, but most learners meet it as abstract syntax. Tavern Regex Interactive Classroom turns a Traditional Chinese curriculum into a complete read, try, test, and review experience.”

### 0:15–0:40 — Lesson experience

**Visual:** Open Lesson 1, scroll briefly through the explanation, then reach an exercise.

**Narration:** “The course has 15 lessons. Each concept leads directly into an embedded exercise, so learners never need to leave the site.”

### 0:40–1:05 — Behavior-based grading

**Visual:** Submit one wrong answer, show feedback, then submit a different valid solution.

**Narration:** “Answers are graded by behavior, not by matching one reference string. Hidden cases check matches, captures, replacements, flags, and edge cases, so alternative correct solutions are accepted.”

### 1:05–1:30 — Safe Playground

**Visual:** Open Playground, run a pattern, show highlights, capture groups, replacement, and HTML preview.

**Narration:** “The Playground explains what the pattern captured and produced. Arbitrary Regex runs in an isolated Web Worker. A timeout terminates and rebuilds the worker, while generated HTML is sanitized and rendered in a sandboxed iframe.”

### 1:30–1:50 — Learning loop

**Visual:** Show practice filters, challenges, review queue, examples, and progress.

**Narration:** “Seventy-seven exercises, targeted review, worked examples, cheatsheets, and local progress turn isolated lessons into a repeatable learning loop. No account or private chat upload is required.”

### 1:50–2:25 — Codex and GPT-5.6

**Visual:** Show the Codex core task, its Phase 0–6 progress messages, a representative code diff, and the passing quality output.

**Narration:** “I defined the audience, curriculum, learning progression, and product decisions. Inside Codex, GPT-5.6 Terra implemented seven gated phases. Codex reviewed every phase, ran independent acceptance tests, and helped design the behavior grader, worker safety boundary, content migration, and release automation.”

### 2:25–2:40 — Result

**Visual:** Return to the homepage and show the public URL.

**Narration:** “The result is a tested educational product that makes practical Regex learning immediate, safe, and approachable for Traditional Chinese users.”

## Submission blockers

- [ ] Verify the official submission-period start date against the first qualifying commit on July 14, 2026.
- [ ] Make the hosted site public; the configured production URL currently returns `401 Unauthorized`.
- [ ] Put the final public URL in this file, the README, and the Devpost testing field.
- [ ] Decide whether the repository will be public or private.
- [ ] If public, add the project owner's chosen license before publishing.
- [ ] If private, share it with `testing@devpost.com` and `build-week-event@openai.com`.
- [ ] Confirm that every dependency, font, image, and third-party reference complies with its license and the event rules.
- [ ] Confirm the project title and on-screen third-party product-name references comply with the event's trademark rule.
- [ ] Record an English demo with clear narration and a duration below three minutes.
- [ ] Upload the video publicly to YouTube and add its URL to Devpost.
- [ ] Show Codex and GPT-5.6 usage in the video, including the core session and a passing verification run.
- [ ] Replace all bracketed placeholders in the submission materials.
- [ ] Re-run `npm run quality` on the exact submitted commit.
- [ ] Test the public URL in a signed-out/incognito browser, including a deep link and 404 page.

