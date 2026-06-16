import { type EvaluationResponse } from '@/lib/prompts/code-evaluation'

interface RubricShape {
  checks: string[]
  hints: string[]
}

const TAG_PATTERN =
  /\b(h[1-6]|p|ul|ol|li|a|img|div|span|section|article|main|header|footer|nav|form|input|button|table|tr|td|th)\b/gi

const STOPWORDS = new Set([
  'the',
  'and',
  'with',
  'from',
  'that',
  'this',
  'have',
  'uses',
  'using',
  'into',
  'your',
  'code',
  'tags',
  'tag',
  'valid',
  'has',
  'one',
  'two',
  'for',
  'las',
  'los',
  'con',
  'una',
  'uno',
  'para',
])

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function toStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) {
    return []
  }

  return value.filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
}

function normalizeRubric(rubric: unknown): RubricShape {
  if (typeof rubric === 'string') {
    try {
      return normalizeRubric(JSON.parse(rubric) as unknown)
    } catch {
      const checks = rubric
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean)

      return {
        checks,
        hints: [],
      }
    }
  }

  if (!isRecord(rubric)) {
    return {
      checks: [],
      hints: [],
    }
  }

  return {
    checks: toStringArray(rubric.checks),
    hints: toStringArray(rubric.hints),
  }
}

function matchesCheck(lowerCode: string, check: string): boolean {
  const negationKeywords = ['no', 'elimina', 'evita', 'sin', 'remove', 'avoid', 'without', 'reemplaza', 'replace']
  const negationRegex = new RegExp(`\\b(${negationKeywords.join('|')})\\b`, 'i')
  const isNegated = negationRegex.test(check)

  const tags = [...new Set(Array.from(check.matchAll(TAG_PATTERN), (match) => match[0].toLowerCase()))]
  const quotedTokens = Array.from(check.matchAll(/"([^"]+)"|'([^']+)'/g), (match) =>
    (match[1] ?? match[2] ?? '').toLowerCase().trim()
  ).filter(Boolean)

  if (tags.length === 0 && quotedTokens.length === 0) {
    return true
  }

  if (quotedTokens.length > 0) {
    if (isNegated) {
      if (quotedTokens.length === 1) {
        return !lowerCode.includes(quotedTokens[0])
      } else {
        const isReplacement = /\b(reemplaza|replace)\b/i.test(check)
        if (isReplacement) {
          return !lowerCode.includes(quotedTokens[0]) && quotedTokens.slice(1).every((token) => lowerCode.includes(token))
        } else {
          return quotedTokens.every((token) => !lowerCode.includes(token))
        }
      }
    } else {
      return quotedTokens.every((token) => lowerCode.includes(token))
    }
  }

  if (tags.length > 0) {
    if (isNegated) {
      if (tags.length === 1) {
        return !lowerCode.includes(`<${tags[0]}`)
      } else {
        const isReplacement = /\b(reemplaza|replace)\b/i.test(check)
        if (isReplacement) {
          return !lowerCode.includes(`<${tags[0]}`)
        }
        return true
      }
    } else {
      return tags.every((tag) => lowerCode.includes(`<${tag}`))
    }
  }

  return true
}

export function fallbackEvaluate(code: string, rubric: unknown): EvaluationResponse {
  const normalizedRubric = normalizeRubric(rubric)
  const lowerCode = code.toLowerCase()
  const { checks, hints } = normalizedRubric

  if (code.trim().length === 0) {
    return {
      score: 30,
      feedback: ['No encontré código suficiente para evaluar. Arrancá por una versión mínima de la solución.'],
      hint: hints[0] ?? 'Empezá por cumplir el primer requisito de la consigna.',
      passed: false,
    }
  }

  if (checks.length === 0) {
    return {
      score: 55,
      feedback: [
        'No había checks estructurados en la rúbrica, así que usé la validación de respaldo.',
        'La solución tiene contenido, pero conviene revisar manualmente el ejercicio.',
      ],
      hint: hints[0],
      passed: true,
    }
  }

  const passedChecks = checks.filter((check) => matchesCheck(lowerCode, check))
  const failedChecks = checks.filter((check) => !matchesCheck(lowerCode, check))
  const passedRatio = passedChecks.length / checks.length
  const passed = passedRatio > 0.5

  return {
    score: passed ? 55 : 30,
    feedback: passed
      ? [
          `La validación de respaldo encontró ${passedChecks.length} de ${checks.length} checks clave.`,
          'Ojo: esto es un fallback heurístico, así que conviene volver a intentar con IA cuando esté disponible.',
        ]
      : [
          `La validación de respaldo solo encontró ${passedChecks.length} de ${checks.length} checks clave.`,
          ...failedChecks.slice(0, 2).map((check) => `Revisá este punto: ${check}`),
        ],
    hint: passed ? hints[0] : hints[0] ?? failedChecks[0],
    passed,
  }
}
