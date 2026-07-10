# Design: Code Concept Explainer

## Technical Approach

Add a "¿Por qué fallé?" button to `code-exercise-client.tsx` that fires a Server Action calling Gemini with a new `concept-explainer` prompt. The action returns a non-persisted explanation string rendered in a side-by-side panel next to the existing technical feedback. A new `explanationRequested` boolean on `Attempt` enforces the 1-per-attempt rate limit. This is the smallest viable cut that respects all five locked product decisions and reuses every existing pattern (Server Action auth, `getGeminiClient()` + `withTimeout()`, Prisma additive migration, non-streaming JSON-free text generation).

## Architecture Decisions

### Decision: Return-visit UX (edge case from spec)

**Choice**: **Option E** — client-side state only, informational message on return visit.
**Alternatives considered**:
- A: Disabled button + "explanation is gone" message. Loses the explanation on navigation; user has no recourse.
- B: "Regenerate" button. Contradicts decision #5 (1 per attempt).
- C: Deterministic regeneration. Gemini is non-deterministic; same prompt ≠ same output.
- D: Persist text too. Contradicts decision #4 (flag-only).
- E (chosen): Explanation lives in `useState`. On return visit, the flag is `true` and the component shows message `"Ya pediste la explicación para este intento"`. The button is gone. The explanation text is not recoverable.
**Rationale**: Respects all 5 product decisions. In the current codebase there is no attempt-history view, so the "return visit" case only arises if the user navigates away mid-session and comes back to the same `attemptId`. The cost of this UX is acceptable for v1; a future history view can revisit decision #4 if users complain.

### Decision: Server Action (not API route)

**Choice**: `explainConcept(attemptId)` Server Action in `app/actions/attempts.ts`.
**Alternatives**: API route under `app/api/`.
**Rationale**: Matches the existing `evaluateAndSaveAttempt` pattern (lines 108-160). Server Actions get auth + cookies for free via `createSupabaseServerClient()`. No need for SSE streaming (decision from proposal: "non-streaming JSON is sufficient").

### Decision: Surface attemptId to the client

**Choice**: Modify `evaluateAndSaveAttempt` to return `attemptId: string` alongside the existing payload.
**Alternatives**: Look up the latest attempt by `(userId, exerciseId, code)` in `explainConcept`. Brittle (race conditions with concurrent submissions).
**Rationale**: The component already has the evaluation result. Adding `attemptId` to the return type is the smallest change. The component stores it in `useState` and passes it to the explainer button handler.

### Decision: Plain text Gemini output (no schema)

**Choice**: `generateContent` without `responseSchema`; read `result.response.text()` as a string.
**Alternatives**: Wrap output in `{ explanation: string }` JSON schema (matches `code-evaluation.ts` pattern).
**Rationale**: Output is a single ~150-word paragraph. Schema overhead is unnecessary; the prompt itself constrains format. A custom `validateExplanationResponse` does a sanity check (non-empty, reasonable length).

### Decision: Non-streaming response

**Choice**: `await withTimeout(model.generateContent(...))`.
**Rationale**: Matches `evaluateCode` (line 123). Proposal explicitly says "non-streaming JSON is sufficient." Streaming adds SSE complexity with no UX benefit for ~150 words.

## Data Flow

```
User clicks "¿Por qué fallé?"
    │
    ▼
CodeExerciseClient (handleExplainClick)
    │  - Reads attemptId from useState
    │  - Sets explanationState = 'loading'
    ▼
explainConcept(attemptId)  [Server Action]
    │  1. createSupabaseServerClient() → user
    │  2. prisma.attempt.findUnique({ where: { id: attemptId } })
    │  3. IDOR guard: attempt.userId === user.id  [REJECT if mismatch]
    │  4. Rate-limit guard: !attempt.explanationRequested  [REJECT if true]
    │  5. Score guard: attempt.aiScore < 60  [REJECT if >= 60]
    │  6. Load lesson.theory via attempt.lessonId
    │  7. buildConceptExplainerPrompt(...) → Gemini → text
    │  8. prisma.attempt.update({ explanationRequested: true })
    │  9. Return { explanation: string, explanationRequested: true }
    │  ⚠ On step 7 error: return error, DO NOT set flag
    ▼
Component: explanationState = 'loaded'
    │  - Stores explanation in useState
    │  - Hides button, renders side-by-side panel
    ▼
[User navigates away → explanation lost from React state]
[User returns → fetches attempt → flag=true → shows message, no button]
```

## File Changes

| File | Action | Description |
|------|--------|-------------|
| `prisma/schema.prisma` | Modify | Add `explanationRequested Boolean @default(false)` to `Attempt` |
| `prisma/migrations/<timestamp>_add_explanation_requested/migration.sql` | Create | `ALTER TABLE "Attempt" ADD COLUMN "explanationRequested" BOOLEAN NOT NULL DEFAULT false;` |
| `lib/prompts/concept-explainer.ts` | Create | `buildConceptExplainerPrompt(input)` + `validateExplanationResponse(raw)`. Inputs: exercise metadata, code, feedback, lesson theory. Output: ~150-word Spanish explanation. |
| `app/actions/attempts.ts` | Modify | (1) Add `attemptId: string` to `evaluateAndSaveAttempt` return type and create result. (2) Add `explainConcept(attemptId)` Server Action with auth/IDOR/rate-limit/score guards. |
| `components/exercise/code-exercise-client.tsx` | Modify | (1) Add `explanation` and `explanationRequested` to component state. (2) Add "¿Por qué fallé?" button under feedback section, visible only when `score < 60 && !explanationRequested`. (3) Add side-by-side panel: existing feedback (left) + explanation (right), responsive stack on mobile. (4) Add "Ya pediste la explicación" message for return-visit case. (5) Loading + error states. |

## Interfaces / Contracts

```typescript
// lib/prompts/concept-explainer.ts
export interface ConceptExplainerInput {
  exercise: { title: string; description: string; evaluationRubric: string }
  userCode: string
  technicalFeedback: string[]   // aiResult.feedback from evaluation
  lessonTheory: string          // lesson.theory (truncated to 1500 chars)
  hint?: string                 // aiResult.hint
}

export function buildConceptExplainerPrompt(input: ConceptExplainerInput): string
export function validateExplanationResponse(raw: unknown): string
```

```typescript
// app/actions/attempts.ts (additions)
export type ExplainConceptResult =
  | { success: true; explanation: string; explanationRequested: true }
  | { success: false; error: 'unauthorized' | 'not_found' | 'already_requested' | 'not_failed' | 'server_error' }

export async function explainConcept(attemptId: string): Promise<ExplainConceptResult>
```

```typescript
// evaluateAndSaveAttempt return type (modified)
export interface EvaluateAndSaveAttemptResult {
  passed: boolean
  aiScore: number
  aiFeedback: Prisma.InputJsonObject
  attemptId: string              // ← new
  explanationRequested: false     // ← new (always false for new attempt)
}
```

## Testing Strategy

No test runner installed (`strict_tdd: false`). Manual smoke testing against seed data:

| Layer | What to Test | Approach |
|-------|-------------|----------|
| Migration | Column added, default `false` for existing rows | `npx prisma migrate dev`; inspect with `npx prisma studio` |
| Prompt | Output is Spanish, ~150 words, concept-focused | Manual: paste into Gemini console with seed exercise |
| Server Action | Auth, IDOR, rate-limit, score guards | Manual: log in as user A, try to call with user B's attemptId; click button twice; click on passed attempt |
| UI | Button visibility, side-by-side layout, return-visit message | Manual: fail an exercise, see button; click, see explanation; reset + fail again, see button again on NEW attempt; navigate away + return on same attempt (if testable) |
| Error path | Gemini timeout, flag stays `false` | Manual: temporarily point `GEMINI_API_KEY` to invalid value, click button, verify retry possible |

Smoke test exercise from seeds: any exercise in `prisma/seeds/` with `BUILD_FROM_SCRATCH` or `DEBUG_CODE` type and a passing rubric.

## Migration / Rollout

**Migration**: Single additive `ALTER TABLE` with `NOT NULL DEFAULT false`. No backfill needed (existing rows get `false`). Safe to deploy without downtime.

**Rollout**: Standard feature branch. No feature flag needed — the button is hidden unless `score < 60 && !explanationRequested`, so it's dormant for passed attempts and attempts that already have the flag set.

**Rollback**: Drop the column; remove the prompt file; remove the action; revert the component. The column drop is the only DB-side change and is non-destructive (data is just a boolean).

## Open Questions

- [ ] Should the migration timestamp use the next slot in the existing sequence (`20260622130000`)? Convention from existing migrations suggests yes.
- [ ] Cap on explanation length for the validation function (e.g., reject > 2000 chars to catch runaway outputs)? Proposal says ~150 words.
- [ ] Should the "Ya pediste la explicación" message link back to the lesson theory as a fallback learning path? Not in scope per proposal but worth a follow-up.
