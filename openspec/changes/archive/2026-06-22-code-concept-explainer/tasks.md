# Tasks: Code Concept Explainer — "¿Por qué fallé?"

## Review Workload Forecast

| Field | Value |
|-------|-------|
| Estimated changed lines | ~320 |
| 400-line budget risk | Low |
| Chained PRs recommended | No |
| Suggested split | Single PR |
| Delivery strategy | ask-always |
| Chain strategy | pending |

Decision needed before apply: No
Chained PRs recommended: No
Chain strategy: feature-branch-chain
400-line budget risk: Low

## Phase 1: Foundation — Schema & Prompt

- **[ ] T1 — Add `explanationRequested` column to Attempt**
  Modify `Attempt` model in `prisma/schema.prisma` with `explanationRequested Boolean @default(false)`. Create migration dir `prisma/migrations/20260622130000_add_explanation_requested/migration.sql` with `ALTER TABLE "Attempt" ADD COLUMN "explanationRequested" BOOLEAN NOT NULL DEFAULT false;`. Run `npx prisma migrate dev` to apply.
  *Files*: `prisma/schema.prisma`, `prisma/migrations/20260622130000_add_explanation_requested/migration.sql`
  *Deps*: none
  *Done*: `prisma migrate dev` succeeds, `npx prisma studio` shows new column on Attempt with default `false`
  *LoC*: ~5
  *Commit*: `feat(db): add explanationRequested column to Attempt`

- **[ ] T2 — Create concept-explainer prompt module**
  Create `lib/prompts/concept-explainer.ts` with `ConceptExplainerInput` interface (exercise metadata, userCode, technicalFeedback[], lessonTheory truncated to 1500 chars, optional hint), `buildConceptExplainerPrompt(input)` returning ~150-word Spanish explanation prompt, and `validateExplanationResponse(raw)` that checks non-empty string < 2000 chars. Follow `lib/prompts/code-evaluation.ts` style but plain-text output (no responseSchema).
  *Files*: `lib/prompts/concept-explainer.ts`
  *Deps*: none
  *Done*: Module exports three symbols: `ConceptExplainerInput`, `buildConceptExplainerPrompt`, `validateExplanationResponse`. Paste prompt into Gemini console yields coherent Spanish explanation.
  *LoC*: ~100
  *Commit*: `feat(prompts): create concept-explainer prompt module`

## Phase 2: Core — Server Actions

- **[ ] T3 — Return attemptId from evaluateAndSaveAttempt**
  Modify `evaluateAndSaveAttempt` in `app/actions/attempts.ts`: update return type to include `attemptId: string` and `explanationRequested: false`. After `prisma.attempt.create`, capture the created record's `id` via `prisma.attempt.create({ ..., select: { id: true } })`. Update the return object. All existing callers (`code-exercise-client.tsx:349`) are type-compatible — the new fields are additive.
  *Files*: `app/actions/attempts.ts`
  *Deps*: none (schema change T1 not blocking since no column access yet)
  *Done*: `evaluateAndSaveAttempt` returns `{ passed, aiScore, aiFeedback, attemptId, explanationRequested: false }`. TS compiles clean.
  *LoC*: ~15
  *Commit*: `feat(api): return attemptId from evaluateAndSaveAttempt`

- **[ ] T4 — Add explainConcept Server Action**
  Add `explainConcept(attemptId: string): Promise<ExplainConceptResult>` to `app/actions/attempts.ts`. Guards in order: (1) auth via `createSupabaseServerClient()`, (2) `prisma.attempt.findUnique` + IDOR (`attempt.userId !== null && attempt.userId === user.id`), (3) `!attempt.explanationRequested` (rate-limit guard), (4) `attempt.aiScore < 60` (score guard). Load `lesson.theory` via `attempt.lessonId`. Build prompt with `buildConceptExplainerPrompt`, call Gemini (`getGeminiClient().getGenerativeModel({ model: GEMINI_MODEL })` + `withTimeout`), validate with `validateExplanationResponse`, then `prisma.attempt.update({ where: { id: attemptId }, data: { explanationRequested: true } })`. Return `{ success: true, explanation, explanationRequested: true }`. On any guard failure or error, return typed error union. DO NOT set `explanationRequested` on prompt error.
  *Files*: `app/actions/attempts.ts`
  *Deps*: T2 (prompt module)
  *Done*: `explainConcept("valid-attempt-id")` returns explanation; `explainConcept("wrong-user-id")` returns `{ success: false, error: "not_found" }`; calling twice on same attempt returns `{ success: false, error: "already_requested" }`; calling on passed attempt returns `{ success: false, error: "not_failed" }`.
  *LoC*: ~80
  *Commit*: `feat(api): add explainConcept server action`

## Phase 3: Integration — Client UI

- **[ ] T5 — Wire explainer button and side-by-side panel**
  In `components/exercise/code-exercise-client.tsx`: (1) add `useState` for `explanation` (string | null), `explanationRequested` (boolean), `explanationState` ('idle' | 'loading' | 'loaded' | 'error'). (2) After `evaluateAndSaveAttempt` returns, capture `attemptId` from result. (3) Render "¿Por qué fallé?" button below existing feedback section, visible only when `aiResult.score < 60 && !explanationRequested`. (4) On click, call `explainConcept(attemptId)`, handle loading/error states. (5) Replace existing feedback section with side-by-side layout on desktop (flex row): left = technical feedback, right = explanation. Stack vertically on mobile. (6) If `explanationRequested` is true but no explanation in state (return visit), show "Ya pediste la explicación para este intento" message instead of button. (7) Reset explanation state on `handleReset`.
  *Files*: `components/exercise/code-exercise-client.tsx`
  *Deps*: T3 (attemptId from evaluateAndSaveAttempt), T4 (explainConcept action)
  *Done*: Fail exercise → see "¿Por qué fallé?" button → click → see explanation side-by-side with feedback → reset + fail again → button on new attempt. Navigate away and back → see "Ya pediste la explicación" message, no button. Score >= 60 → no button. Error path shows retry-capable state.
  *LoC*: ~120
  *Commit*: `feat(ui): wire explainer button and side-by-side panel`
