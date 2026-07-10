# Proposal: Code Concept Explainer — "¿Por qué fallé?"

## Intent

When learners fail an exercise (score < 60), the existing Gemini evaluation gives **technical feedback** — what's wrong in the code. But it doesn't explain the **underlying concept** the learner is missing. Research on elaborative interrogation (Dunlosky 2013) shows that asking "why?" is one of the most effective learning strategies. This feature adds a "¿Por qué fallé?" button on failed attempts that generates a conceptual explanation in professional Spanish, helping learners understand the *concept* behind the failure, not just the *symptom*.

## Scope

### In Scope
- "¿Por qué fallé?" button on failed attempts (score < 60) in `code-exercise-client.tsx`
- New Gemini prompt (`lib/prompts/concept-explainer.ts`) that generates conceptual explanations from exercise theory, evaluation feedback, and user code
- Server action or API route to invoke the explainer prompt
- Side-by-side layout: existing technical feedback + new conceptual explanation panel
- `explanationRequested: Boolean @default(false)` field on `Attempt` model (additive Prisma migration)
- One explanation per attempt (button disables after first use, enforced by flag)

### Out of Scope
- Explanations for passed attempts (score ≥ 60)
- Persisting the explanation text in the database (flag-only)
- Explanation caching or reuse across attempts
- Streaming response (non-streaming JSON is sufficient)
- Changes to the existing evaluation prompt or scoring logic

## Capabilities

### New Capabilities
- `concept-explainer`: Generates and displays conceptual explanations for failed exercise attempts using Gemini, triggered by user action, displayed alongside existing technical feedback.

### Modified Capabilities
- None. The existing evaluation flow (`code-evaluation` prompt, `evaluateCode` function, `evaluateAndSaveAttempt` action) is unchanged at the spec level.

## Approach

1. **Prisma migration**: Add `explanationRequested Boolean @default(false)` to `Attempt` model. Additive, non-breaking.
2. **Prompt**: New `lib/prompts/concept-explainer.ts` with `buildConceptExplainerPrompt(exercise, code, feedback, lessonTheory)` — instructs Gemini to explain the *concept* the learner is missing, in professional Spanish, referencing the lesson theory.
3. **Server action**: New `explainConcept` action in `app/actions/attempts.ts` (or dedicated file) that: validates auth, checks `explanationRequested` flag, calls Gemini via `getGeminiClient()` + `withTimeout()`, sets flag to `true`, returns explanation text.
4. **UI**: In `code-exercise-client.tsx`, when `aiResult.score < 60` and state is `failed`:
   - Show "¿Por qué fallé?" button below the feedback section
   - On click: call server action, display explanation in a side-by-side panel next to existing feedback
   - Disable button after first click (flag is `true`)
5. **No streaming**: Use non-streaming `generateContent` (same pattern as `evaluateCode`), not the streaming pattern from `app/api/chat/route.ts`.

## Affected Areas

| Area | Impact | Description |
|------|--------|-------------|
| `prisma/schema.prisma` | Modified | Add `explanationRequested` field to `Attempt` |
| `prisma/migrations/` | New | Additive migration for the new column |
| `lib/prompts/concept-explainer.ts` | New | Concept explainer prompt builder |
| `app/actions/attempts.ts` | Modified | Add `explainConcept` server action |
| `components/exercise/code-exercise-client.tsx` | Modified | Add button, side-by-side layout, explanation state |

## Risks

| Risk | Likelihood | Mitigation |
|------|------------|------------|
| Flag-only persistence: user clicks button, explanation renders client-side, navigates away, returns → button disabled but explanation text is gone | High | Design phase must decide: (a) client-side only (acceptable — user can re-run exercise), (b) store text too (increases DB cost), or (c) regenerate deterministically. Recommend option (a) with UX message "Ya pediste la explicación para este intento". |
| Gemini API cost: each explanation is an additional API call per failed attempt | Medium | Enforced 1-per-attempt limit via flag. No retry mechanism. |
| Explanation quality depends on lesson theory context | Low | Prompt includes `lessonTheory` from the Lesson model for grounding. |

## Rollback Plan

1. Revert Prisma migration: `prisma migrate rollback` (removes `explanationRequested` column)
2. Remove `lib/prompts/concept-explainer.ts`
3. Remove `explainConcept` action from `app/actions/attempts.ts`
4. Revert UI changes in `code-exercise-client.tsx` (button + side-by-side layout)
5. All changes are additive — no existing behavior is modified, so rollback is safe.

## Dependencies

- **Gemini API** (existing): Same `gemini-3-flash-preview` model, same `getGeminiClient()` + `withTimeout()` pattern
- **Prisma migration** (additive): Single new boolean column with default value
- **Lesson theory data**: Already available via `lesson.theory` field — no new data source needed

## Success Criteria

- [ ] "¿Por qué fallé?" button appears ONLY on failed attempts (score < 60)
- [ ] Button triggers a Gemini call and displays a conceptual explanation in professional Spanish
- [ ] Button disables after first use (enforced by `explanationRequested` flag)
- [ ] Side-by-side layout renders technical feedback + conceptual explanation without breaking existing UI
- [ ] Prisma migration applies cleanly with no data loss
- [ ] Existing evaluation flow is unaffected (no regression in `evaluateCode` or `evaluateAndSaveAttempt`)
