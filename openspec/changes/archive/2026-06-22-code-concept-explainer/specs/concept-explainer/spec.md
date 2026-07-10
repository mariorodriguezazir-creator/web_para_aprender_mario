# Concept Explainer Specification

## Purpose

Generates conceptual explanations for failed exercise attempts (score < 60). A "¿Por qué fallé?" button triggers a Gemini call producing a ~150-word explanation in professional Spanish, displayed side-by-side with technical feedback. One explanation per attempt, enforced by a persisted flag.

## Requirements

### Requirement: Explanation Button Visibility

The system SHALL display a "¿Por qué fallé?" button ONLY when `aiScore < 60` AND `exerciseState === 'failed'`. The button MUST NOT appear for passed attempts or during evaluation.

#### Scenario: Failed attempt shows button
- GIVEN `aiScore < 60` and `exerciseState === 'failed'`
- WHEN the feedback section renders
- THEN the button is visible below the feedback panel

#### Scenario: Passed attempt hides button
- GIVEN `aiScore >= 60` and `exerciseState === 'passed'`
- WHEN the feedback section renders
- THEN the button is NOT in the DOM

#### Scenario: Button disabled after explanation requested
- GIVEN a failed attempt with `explanationRequested === true`
- WHEN the component renders
- THEN the button is disabled OR replaced by an informational message

### Requirement: Explanation Generation

The system SHALL call Gemini with a prompt receiving exercise metadata, user code, technical feedback, and lesson theory. Output MUST be professional Spanish, ~150 words, focused on the CONCEPT not syntax errors.

#### Scenario: First click generates explanation
- GIVEN `explanationRequested === false`
- WHEN user clicks the button
- THEN `explainConcept` action invokes Gemini, returns explanation
- AND explanation renders side-by-side with technical feedback
- AND `explanationRequested` is set to `true`

#### Scenario: Explanation references lesson theory
- GIVEN the lesson has `theory` content
- WHEN the prompt is built
- THEN `lesson.theory` is included as context

#### Scenario: Concept focus over syntax
- GIVEN technical feedback describes syntax errors
- WHEN Gemini generates the explanation
- THEN output addresses the conceptual gap, not the syntax detail

### Requirement: Rate Limiting

The system SHALL enforce one explanation per Attempt via the `explanationRequested` flag.

#### Scenario: First request sets flag
- GIVEN `explanationRequested === false`
- WHEN `explainConcept` succeeds
- THEN Attempt is updated to `explanationRequested: true`

#### Scenario: Return visit after flag set
- GIVEN `explanationRequested === true` and user navigates back
- WHEN the component renders
- THEN the system communicates the explanation was already requested
- AND provides a clear path forward (design phase defines exact UX — text is not persisted)

#### Scenario: Different attempt has independent limit
- GIVEN Attempt A with flag `true` and Attempt B with flag `false`
- WHEN user views Attempt B
- THEN the button is active for Attempt B

### Requirement: Side-by-Side Layout

The system SHALL display explanation alongside technical feedback in a responsive two-column layout.

#### Scenario: Desktop side-by-side
- GIVEN explanation loaded, viewport ≥ 768px
- THEN feedback and explanation render in adjacent columns

#### Scenario: Mobile stacked
- GIVEN explanation loaded, viewport < 768px
- THEN feedback and explanation stack vertically

#### Scenario: No explanation requested
- GIVEN no explanation loaded
- THEN only technical feedback is visible, button is present

### Requirement: Flag Persistence

The system SHALL persist `explanationRequested` via an additive Prisma migration. Existing records MUST default to `false`.

#### Scenario: Migration adds column with default
- GIVEN existing Attempt records
- WHEN migration runs
- THEN all records get `explanationRequested = false`, no data loss

#### Scenario: Reload preserves flag
- GIVEN `explanationRequested === true`
- WHEN user reloads the page
- THEN flag is read from DB, button state reflects `true`

### Requirement: Error Handling

The system SHALL handle Gemini failures without setting the flag, allowing retry.

#### Scenario: Gemini API error or timeout
- GIVEN `explanationRequested === false`
- WHEN Gemini call fails
- THEN user sees error message, flag remains `false`, button is retryable

#### Scenario: Empty or invalid response
- GIVEN Gemini returns empty/unparseable content
- WHEN response is validated
- THEN user sees error message, flag remains `false`
