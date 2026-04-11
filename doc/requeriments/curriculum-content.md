# docs/requirements/curriculum-content.md
<!-- version: 1.0.0 | date: 2026-04-06 | feature: curriculum-content | epic: Epic-2, Epic-7, Epic-8 -->

---
depends-on: learning-ecosystem.md (IDE + AI Evaluator must exist)
---

## Overview
Defines the pedagogical mechanics: DB-driven curriculum structure, 3 exercise types, theory-first flow, failure block, and SM-2 spaced repetition engine.

---

## Story 1 — DB-Driven Curriculum Structure
**As Mario, I want all curriculum (modules, lessons, theory, exercises) in the DB so I can update content without redeploying.**

### AC-1
Lesson page fetches module, lesson, theory, and exercises from Supabase via Prisma — no hardcoded content.

### AC-2
Editing a Supabase row reflects on next page load — no rebuild needed.

### AC-3
`npx prisma db seed` populates all 3 modules (HTML, CSS, JS), 21 lessons, and ≥3 exercises per lesson.

### AC-4
Exercises returned in order: COMPLETE_PARTIAL (1) → DEBUG_CODE (2) → BUILD_FROM_SCRATCH (3).

### Definition of Done
- [ ] Prisma schema: Module, Lesson, Exercise, ExerciseType enum
- [ ] Seed script: prisma/seed.ts
- [ ] RSC fetches from DB at request time (no hardcoded content)
- [ ] DB error shows error boundary: "Error cargando lección"
- [ ] Unit test: seed validates schema compliance

### Security AC
Prisma parameterized queries — no raw SQL injection risk.

### A11y AC
Theory HTML uses semantic headings, `<code>`, `<pre>`. No inline styles overriding contrast.

### Changelog
| Version | Date | Description |
|---|---|---|
| 1.0.0 | 2026-04-06 | Initial |

---

## Story 2 — Three Exercise Types
**As Mario, I want 3 exercise types per lesson (complete, debug, build) to practice the same concept from multiple angles.**

### AC-1 (COMPLETE_PARTIAL)
Starter code has `// TODO:` gaps. Description explains what to fill in.

### AC-2 (DEBUG_CODE)
Starter code has 2-4 intentional bugs. Description says "encuentra y corrige los errores."

### AC-3 (BUILD_FROM_SCRATCH)
Starter code is empty or scaffolded. Description specifies what to build.

### AC-4
Gemini evaluation prompt is customized per exercise type via `buildEvaluationPrompt(code, exercise)`.

### Definition of Done
- [ ] ExerciseType enum: BUILD_FROM_SCRATCH, DEBUG_CODE, COMPLETE_PARTIAL
- [ ] `buildEvaluationPrompt()` produces distinct prompt per type
- [ ] UI badge per type: 🧩 Completa / 🐛 Depura / 🏗️ Construye
- [ ] Unit test: prompt generation for all 3 types

### Security AC
`exercise.evaluationRubric` from seed (trusted) — no user injection into rubric.

### A11y AC
Exercise type badge: `aria-label="Tipo: [type name]"`.

### Changelog
| Version | Date | Description |
|---|---|---|
| 1.0.0 | 2026-04-06 | Initial |

---

## Story 3 — Theory-First Lesson Flow
**As Mario, I want to read theory before seeing exercises so I have conceptual foundation before practice.**

### AC-1
First lesson visit: theory panel shown, exercise section hidden behind "Listo para practicar" button.

### AC-2
After clicking "Listo para practicar": exercises reveal, theory collapses to "Ver teoría" toggle.

### AC-3
Toggling theory does not reset code in Monaco editor.

### AC-4
Already-completed lessons bypass the theory gate.

### Definition of Done
- [ ] Theory gate on first visit
- [ ] "Ver teoría" toggle always accessible
- [ ] Code preserved on toggle
- [ ] Gate bypassed for completed lessons
- [ ] E2E: first visit → click → toggle → code preserved

### Security AC
Theory HTML from trusted DB seed. Future admin UI must sanitize via DOMPurify.

### A11y AC
"Listo para practicar" button: `aria-expanded` on theory panel.
Theory panel: `id="theory-panel"`, `aria-controls` on toggle button.

### Changelog
| Version | Date | Description |
|---|---|---|
| 1.0.0 | 2026-04-06 | Initial |

---

## Story 4 — Failure Block Mechanic
**As Mario, I want to be locked out for 2 hours after 3 consecutive fails so I'm forced to take a break and re-read theory.**

### AC-1
3 consecutive `passed:false` on same exercise → BlockEvent created (`unlocksAt = now + 2h`), IDE read-only, countdown shown.

### AC-2
Block survives page refresh (derived from `BlockEvent.unlocksAt`).

### AC-3
Block lifts automatically when countdown reaches 00:00:00 — no refresh needed.

### AC-4
Chatbot receives block state and suggests theory review.

### AC-5
Passing an exercise resets consecutive counter to 0 for that exercise.

### Definition of Done
- [ ] Consecutive failure check in POST /api/attempt
- [ ] BlockEvent created on 3rd consecutive fail
- [ ] Monaco read-only when block active
- [ ] Countdown client-side, authoritative `unlocksAt` from server
- [ ] Auto-lift on countdown expiry
- [ ] Unit test: `getConsecutiveFailures()`, `isBlockActive()`
- [ ] Integration: 3 fails → BlockEvent in DB
- [ ] POST /api/attempt with active block → 423 Locked

### Security AC
Block enforced server-side. Client cannot bypass: POST /api/attempt returns 423 if block active.

### A11y AC
Countdown: `role="status"` + `aria-live="assertive"`.
Locked IDE: `aria-disabled="true"`.

### Changelog
| Version | Date | Description |
|---|---|---|
| 1.0.0 | 2026-04-06 | Initial |

---

## Story 5 — SM-2 Spaced Repetition
**As Mario, I want a daily review queue based on SM-2 so I don't forget what I've learned.**

### AC-1
Lesson completion → ReviewCard created: `repetitions=0`, `interval=1`, `easeFactor=2.5`, `nextReviewAt=now+1d`.

### AC-2
Review queue shows all lessons with `nextReviewAt ≤ today`. Nav badge shows count.

### AC-3
After review, SM-2 updates card: quality derived from AI score → new interval/EF/nextReviewAt.

### AC-4
Overdue reviews accumulate — they don't disappear.

### AC-5
EF < 1.5 → lesson flagged "⚠️ Lección difícil — considera releer la teoría".

### Definition of Done
- [ ] ReviewCard created on lesson completion
- [ ] `calculateNextReview(card, quality)` via sm-2-ts
- [ ] GET /api/review-queue returns due lessons
- [ ] POST /api/review-complete updates ReviewCard
- [ ] Nav badge count
- [ ] Low-EF flag visible in queue
- [ ] Unit: calculateNextReview for quality 0-5
- [ ] Integration: complete lesson → ReviewCard → appears tomorrow

### Security AC
Quality score derived server-side from AI score. Client cannot manipulate SM-2 state directly.

### A11y AC
Review queue: `role="list"`, items `role="listitem"` with `aria-label`.
Nav badge: `aria-label="X revisiones pendientes"`.

### Dependencies
- Story 1 (DB schema) must be complete
- Epic-4 (AI evaluator) must exist for review scoring

## Risks
| Risk | Mitigation |
|---|---|
| AI evaluation inconsistency on DEBUG_CODE | Include explicit bug list in evaluationRubric |
| Block mechanic feels punishing | Supportive message + chatbot help during block |
| SM-2 reviews ignored | Nav badge + login reminder |

## Changelog
| Version | Date | Description |
|---|---|---|
| 1.0.0 | 2026-04-06 | Initial — 5 stories: DB curriculum, 3 types, theory-first, failure block, SM-2 |
