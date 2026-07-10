import { type ResponseSchema, SchemaType } from '@google/generative-ai'

import { PASSING_SCORE } from '@/lib/prompts/code-evaluation'
import {
  type CapstoneEvaluationResult,
  type CriterionResult,
} from '@/lib/types/capstone'

const criterionDescriptions = {
  functionality:
    'Evalúa si la solución cumple la consigna, resuelve el problema principal y cubre los casos de uso esperados.',
  codeQuality:
    'Evalúa claridad, legibilidad, nombres, consistencia y facilidad de mantenimiento.',
  architecture:
    'Evalúa organización, separación de responsabilidades y diseño general de la solución.',
  bestPractices:
    'Evalúa si usa prácticas recomendadas del lenguaje o framework indicado.',
  errorHandling:
    'Evalúa validaciones, manejo de casos borde y resiliencia ante errores esperables.',
  documentation:
    'Evalúa comentarios, nombres autoexplicativos y señales suficientes para entender la intención.',
  performance:
    'Evalúa decisiones básicas de eficiencia, evitando trabajo innecesario o patrones claramente costosos.',
  accessibility:
    'Evalúa accesibilidad cuando aplique; si el tipo de proyecto no hace relevante este criterio, puede aprobar con feedback explicativo.',
} as const

const criterionKeys = Object.keys(criterionDescriptions) as Array<keyof typeof criterionDescriptions>

function buildCriterionSchema(description: string): ResponseSchema {
  return {
    type: SchemaType.OBJECT,
    description,
    properties: {
      score: {
        type: SchemaType.NUMBER,
        description: 'Puntaje entre 0 y 100 para este criterio.',
      },
      passed: {
        type: SchemaType.BOOLEAN,
        description: 'true solo si score >= 70. Igual va a ser recalculado del lado del servidor.',
      },
      feedback: {
        type: SchemaType.STRING,
        description: 'Feedback corto, concreto y accionable en español rioplatense.',
      },
    },
    required: ['score', 'passed', 'feedback'],
  }
}

export const capstoneResponseSchema: ResponseSchema = {
  type: SchemaType.OBJECT,
  properties: {
    functionality: buildCriterionSchema(criterionDescriptions.functionality),
    codeQuality: buildCriterionSchema(criterionDescriptions.codeQuality),
    architecture: buildCriterionSchema(criterionDescriptions.architecture),
    bestPractices: buildCriterionSchema(criterionDescriptions.bestPractices),
    errorHandling: buildCriterionSchema(criterionDescriptions.errorHandling),
    documentation: buildCriterionSchema(criterionDescriptions.documentation),
    performance: buildCriterionSchema(criterionDescriptions.performance),
    accessibility: buildCriterionSchema(criterionDescriptions.accessibility),
    totalScore: {
      type: SchemaType.NUMBER,
      description: 'Cantidad de criterios aprobados entre 0 y 8.',
    },
    overallFeedback: {
      type: SchemaType.STRING,
      description: 'Resumen final de la evaluación en español rioplatense.',
    },
    passed: {
      type: SchemaType.BOOLEAN,
      description: 'true solo si al menos 7 de 8 criterios aprueban. Igual va a ser recalculado.',
    },
  },
  required: [
    'functionality',
    'codeQuality',
    'architecture',
    'bestPractices',
    'errorHandling',
    'documentation',
    'performance',
    'accessibility',
    'totalScore',
    'overallFeedback',
    'passed',
  ],
}

export function buildCapstoneEvaluationPrompt(input: {
  brief: string
  code: string
  language: string
}): string {
  const rubricSection = criterionKeys
    .map((criterion, index) => `${index + 1}. ${criterion}: ${criterionDescriptions[criterion]}`)
    .join('\n')

  return [
    'Sos un evaluador técnico senior de DevLearn.',
    'Tenés que evaluar un capstone usando exactamente 8 criterios obligatorios.',
    'Respondé SOLO con JSON válido. No uses markdown, no agregues texto afuera del JSON.',
    'Reglas obligatorias:',
    '- Basate en la consigna y en el código real. No inventes funcionalidades inexistentes.',
    '- Cada criterio debe tener score entre 0 y 100, passed boolean y feedback string.',
    '- Escribí todo el feedback en español rioplatense, claro y accionable.',
    '- Si un criterio aplica parcialmente, igual evaluá lo observable en el código.',
    '- Si accesibilidad o documentación no aplican del todo por el tipo de entrega, podés aprobarlos con score 80 y explicar por qué.',
    '- totalScore debe representar cuántos criterios aprobaron.',
    '- passed global debe ser true únicamente si totalScore es 7 u 8.',
    '',
    `Lenguaje principal: ${input.language}`,
    '',
    'Criterios de evaluación:',
    rubricSection,
    '',
    'Brief del capstone:',
    input.brief,
    '',
    'Código entregado por el estudiante:',
    '```',
    input.code,
    '```',
  ].join('\n')
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function normalizeScore(value: unknown): number {
  if (typeof value !== 'number' || Number.isNaN(value)) {
    throw new Error('Capstone criterion score must be a valid number')
  }

  return Math.min(100, Math.max(0, Math.round(value)))
}

function normalizeFeedback(value: unknown, criterion: string): string {
  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new Error(`Capstone criterion feedback for ${criterion} must be a non-empty string`)
  }

  return value.trim()
}

function normalizeCriterion(raw: unknown, criterion: string): CriterionResult {
  if (!isRecord(raw)) {
    throw new Error(`Capstone criterion ${criterion} must be an object`)
  }

  const score = normalizeScore(raw.score)

  return {
    score,
    passed: score >= PASSING_SCORE,
    feedback: normalizeFeedback(raw.feedback, criterion),
  }
}

export function validateAndNormalizeCapstoneResult(
  raw: unknown
): CapstoneEvaluationResult {
  if (!isRecord(raw)) {
    throw new Error('Gemini capstone response must be an object')
  }

  const functionality = normalizeCriterion(raw.functionality, 'functionality')
  const codeQuality = normalizeCriterion(raw.codeQuality, 'codeQuality')
  const architecture = normalizeCriterion(raw.architecture, 'architecture')
  const bestPractices = normalizeCriterion(raw.bestPractices, 'bestPractices')
  const errorHandling = normalizeCriterion(raw.errorHandling, 'errorHandling')
  const documentation = normalizeCriterion(raw.documentation, 'documentation')
  const performance = normalizeCriterion(raw.performance, 'performance')
  const accessibility = normalizeCriterion(raw.accessibility, 'accessibility')

  const criteria = [
    functionality,
    codeQuality,
    architecture,
    bestPractices,
    errorHandling,
    documentation,
    performance,
    accessibility,
  ]

  const totalScore = criteria.filter((criterion) => criterion.passed).length

  if (typeof raw.overallFeedback !== 'string' || raw.overallFeedback.trim().length === 0) {
    throw new Error('Gemini capstone response overallFeedback must be a non-empty string')
  }

  return {
    functionality,
    codeQuality,
    architecture,
    bestPractices,
    errorHandling,
    documentation,
    performance,
    accessibility,
    totalScore,
    overallFeedback: raw.overallFeedback.trim(),
    passed: totalScore >= 7,
  }
}
