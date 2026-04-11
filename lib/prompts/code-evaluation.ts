import { type ResponseSchema, SchemaType } from '@google/generative-ai'

export interface EvaluationResponse {
  score: number
  feedback: string[]
  hint?: string
  passed: boolean
}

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
    evaluationRubric: any
  },
  userCode: string
): string {
  const rubricText = JSON.stringify(exercise.evaluationRubric, null, 2)

  return [
    'Sos un evaluador técnico de DevLearn.',
    'Evaluá el código del estudiante contra la rúbrica del ejercicio.',
    'Respondé SOLO con JSON válido, sin markdown ni texto extra.',
    'Reglas obligatorias:',
    '- score debe ser un número entero o decimal entre 0 y 100.',
    '- feedback debe ser un array de 2 a 5 observaciones concretas en español rioplatense.',
    '- hint es opcional y conviene incluirla solo si la solución no aprueba.',
    '- passed debe ser true únicamente si score >= 70.',
    '- Basate en la rúbrica y en el código real; no inventes problemas que no se vean en el código.',
    '',
    `Título: ${exercise.title}`,
    `Descripción: ${exercise.description}`,
    '',
    'Rúbrica de evaluación:',
    rubricText,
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
    passed: score >= 70,
  }
}
