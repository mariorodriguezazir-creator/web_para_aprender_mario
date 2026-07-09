import { describe, expect, it } from 'vitest'

import { validateAndNormalizeCapstoneResult } from './capstone-evaluation'

const CRITERION_KEYS = [
  'functionality',
  'codeQuality',
  'architecture',
  'bestPractices',
  'errorHandling',
  'documentation',
  'performance',
  'accessibility',
] as const

function criterion(score: number) {
  return { score, passed: true, feedback: 'Feedback concreto.' }
}

/** Build a raw Gemini response from an array of 8 criterion scores. */
function rawFromScores(scores: number[], overrides: Record<string, unknown> = {}) {
  const raw: Record<string, unknown> = {
    totalScore: 0,
    overallFeedback: 'Resumen general de la entrega.',
    passed: false,
  }

  CRITERION_KEYS.forEach((key, index) => {
    raw[key] = criterion(scores[index])
  })

  return { ...raw, ...overrides }
}

describe('validateAndNormalizeCapstoneResult', () => {
  it('recomputes totalScore as the count of criteria scoring >= 70', () => {
    const result = validateAndNormalizeCapstoneResult(
      rawFromScores([80, 80, 80, 80, 80, 80, 80, 80])
    )

    expect(result.totalScore).toBe(8)
    expect(result.passed).toBe(true)
  })

  it('passes with exactly 7 of 8 criteria (threshold)', () => {
    const result = validateAndNormalizeCapstoneResult(
      rawFromScores([80, 80, 80, 80, 80, 80, 80, 60])
    )

    expect(result.totalScore).toBe(7)
    expect(result.passed).toBe(true)
  })

  it('fails with 6 of 8 criteria', () => {
    const result = validateAndNormalizeCapstoneResult(
      rawFromScores([80, 80, 80, 80, 80, 80, 60, 60])
    )

    expect(result.totalScore).toBe(6)
    expect(result.passed).toBe(false)
  })

  it('ignores the model-provided totalScore and passed flags', () => {
    const result = validateAndNormalizeCapstoneResult(
      rawFromScores([10, 10, 10, 10, 10, 10, 10, 10], {
        totalScore: 8,
        passed: true,
      })
    )

    expect(result.totalScore).toBe(0)
    expect(result.passed).toBe(false)
  })

  describe('score normalization', () => {
    it('clamps scores above 100 and below 0', () => {
      const result = validateAndNormalizeCapstoneResult(
        rawFromScores([150, -20, 80, 80, 80, 80, 80, 80])
      )

      expect(result.functionality.score).toBe(100)
      expect(result.codeQuality.score).toBe(0)
    })

    it('rounds a fractional score so 69.6 counts as passing', () => {
      const result = validateAndNormalizeCapstoneResult(
        rawFromScores([69.6, 80, 80, 80, 80, 80, 80, 80])
      )

      expect(result.functionality.score).toBe(70)
      expect(result.functionality.passed).toBe(true)
      expect(result.totalScore).toBe(8)
    })
  })

  describe('rejects malformed responses', () => {
    it('throws when a criterion is missing', () => {
      const raw = rawFromScores([80, 80, 80, 80, 80, 80, 80, 80])
      delete (raw as Record<string, unknown>).accessibility

      expect(() => validateAndNormalizeCapstoneResult(raw)).toThrow()
    })

    it('throws when a criterion score is not a number', () => {
      const raw = rawFromScores([80, 80, 80, 80, 80, 80, 80, 80])
      ;(raw as Record<string, unknown>).functionality = {
        score: 'high',
        passed: true,
        feedback: 'x',
      }

      expect(() => validateAndNormalizeCapstoneResult(raw)).toThrow()
    })

    it('throws when a criterion feedback is empty', () => {
      const raw = rawFromScores([80, 80, 80, 80, 80, 80, 80, 80])
      ;(raw as Record<string, unknown>).functionality = {
        score: 80,
        passed: true,
        feedback: '   ',
      }

      expect(() => validateAndNormalizeCapstoneResult(raw)).toThrow()
    })

    it('throws when overallFeedback is missing or empty', () => {
      expect(() =>
        validateAndNormalizeCapstoneResult(
          rawFromScores([80, 80, 80, 80, 80, 80, 80, 80], { overallFeedback: '' })
        )
      ).toThrow()
    })

    it('throws when input is not an object', () => {
      expect(() => validateAndNormalizeCapstoneResult(null)).toThrow()
    })
  })
})
