import { type ResponseSchema, SchemaType } from '@google/generative-ai'

/** Minimum score (0-100) required to pass an exercise or challenge. */
export const PASSING_SCORE = 70

export interface EvaluationResponse {
  score: number
  feedback: string[]
  hint?: string
  passed: boolean
}

export interface EvaluationVisualContext {
  previewFixtureHtml?: string | null
  targetSelectors?: string[] | null
  missingTargetSelectors?: string[]
}

export const VISUAL_VERIFICATION_DISCLAIMER =
  'No se puede verificar el resultado visual para este ejercicio'

export const EVALUATION_SCHEMA: ResponseSchema = {
  type: SchemaType.OBJECT,
  properties: {
    score: {
      type: SchemaType.NUMBER,
      description: 'Puntaje entre 0 y 100',
    },
    feedback: {
      type: SchemaType.ARRAY,
      description: 'Lista de observaciones concretas en español rioplatense',
      items: {
        type: SchemaType.STRING,
      },
    },
    hint: {
      type: SchemaType.STRING,
      description: 'Pista opcional para ayudar al estudiante si no aprobó',
    },
    passed: {
      type: SchemaType.BOOLEAN,
      description: 'true solo si el puntaje es mayor o igual a 70',
    },
  },
  required: ['score', 'feedback', 'passed'],
}

export function buildEvaluationPrompt(
  exercise: {
    title: string
    description: string
    evaluationRubric: unknown
  },
  userCode: string,
  visualContext?: EvaluationVisualContext
): string {
  const rubricText = JSON.stringify(exercise.evaluationRubric, null, 2)
  const targetSelectors = visualContext?.targetSelectors?.filter(
    (selector) => selector.trim().length > 0
  )
  const missingTargetSelectors = visualContext?.missingTargetSelectors ?? []
  const fixtureHtml = visualContext?.previewFixtureHtml?.trim()
  const hasFixture = Boolean(fixtureHtml)
  const hasVisualMetadata = Boolean(visualContext)
  const canVerifyVisualTargets = hasFixture && targetSelectors && targetSelectors.length > 0 && missingTargetSelectors.length === 0

  return [
    'Sos un evaluador técnico de DevLearn.',
    'Evaluá el código del estudiante contra la rúbrica del ejercicio.',
    'Respondé SOLO con JSON válido, sin markdown ni texto extra.',
    'Reglas obligatorias:',
    '- score debe ser un número entero o decimal entre 0 y 100.',
    '- feedback debe ser un array de 2 a 5 observaciones concretas en español rioplatense.',
    '- hint es opcional y conviene incluirla solo si la solución no aprueba.',
    `- passed debe ser true únicamente si score >= ${PASSING_SCORE}.`,
    '- Basate en la rúbrica y en el código real; no inventes problemas que no se vean en el código.',
    '- No afirmes que el resultado visual es correcto si no hay fixture HTML específico o si faltan selectores objetivo en ese fixture.',
    `- Si no se puede verificar el resultado visual, feedback DEBE incluir exactamente: "${VISUAL_VERIFICATION_DISCLAIMER}".`,
    '- En ese caso, podés evaluar sintaxis, estructura y correspondencia textual con la rúbrica, pero no éxito visual de elementos concretos.',
    '',
    `Título: ${exercise.title}`,
    `Descripción: ${exercise.description}`,
    '',
    'Rúbrica de evaluación:',
    rubricText,
    '',
    'Contexto de vista previa visual:',
    hasVisualMetadata
      ? [
          `Fixture HTML específico disponible: ${hasFixture ? 'sí' : 'no'}`,
          `Selectores objetivo: ${targetSelectors?.length ? targetSelectors.join(', ') : 'no definidos'}`,
          `Selectores objetivo ausentes del fixture: ${missingTargetSelectors.length ? missingTargetSelectors.join(', ') : 'ninguno'}`,
          `Puede verificar objetivos visuales concretos: ${canVerifyVisualTargets ? 'sí' : 'no'}`,
          hasFixture ? `Fixture HTML:\n${fixtureHtml}` : 'Fixture HTML: no provisto',
        ].join('\n')
      : 'No se proveyó metadata de fixture. No hagas afirmaciones de éxito visual concreto.',
    '',
    'Código del estudiante:',
    '```',
    userCode,
    '```',
  ].join('\n')
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

export function validateEvaluationResponse(raw: unknown): EvaluationResponse {
  if (!isRecord(raw)) {
    throw new Error('Gemini response must be an object')
  }

  const score = raw.score
  const feedback = raw.feedback
  const hint = raw.hint
  const passed = raw.passed

  if (typeof score !== 'number' || Number.isNaN(score) || score < 0 || score > 100) {
    throw new Error('Gemini response score must be a number between 0 and 100')
  }

  if (!Array.isArray(feedback) || feedback.length === 0) {
    throw new Error('Gemini response feedback must be a non-empty array')
  }

  if (!feedback.every((item) => typeof item === 'string' && item.trim().length > 0)) {
    throw new Error('Gemini response feedback items must be non-empty strings')
  }

  if (typeof passed !== 'boolean') {
    throw new Error('Gemini response passed must be a boolean')
  }

  if (hint !== undefined && (typeof hint !== 'string' || hint.trim().length === 0)) {
    throw new Error('Gemini response hint must be a non-empty string when provided')
  }

  return {
    score,
    feedback,
    hint,
    passed: score >= PASSING_SCORE,
  }
}
