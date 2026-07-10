import { describe, expect, it } from 'vitest'

import {
  buildConceptExplainerPrompt,
  evaluateConceptEligibility,
  validateExplanationResponse,
} from './concept-explainer'

describe('validateExplanationResponse', () => {
  it('returns the trimmed explanation for a valid string', () => {
    expect(validateExplanationResponse('  Una explicación clara.  ')).toBe(
      'Una explicación clara.'
    )
  })

  it('throws when input is not a string', () => {
    expect(() => validateExplanationResponse(42)).toThrow()
    expect(() => validateExplanationResponse(null)).toThrow()
  })

  it('throws when the explanation is empty or whitespace only', () => {
    expect(() => validateExplanationResponse('')).toThrow()
    expect(() => validateExplanationResponse('    ')).toThrow()
  })

  it('accepts an explanation at the 2000-char limit', () => {
    const text = 'a'.repeat(2000)
    expect(validateExplanationResponse(text)).toHaveLength(2000)
  })

  it('throws when the explanation exceeds 2000 chars', () => {
    expect(() => validateExplanationResponse('a'.repeat(2001))).toThrow()
  })
})

describe('evaluateConceptEligibility', () => {
  const owner = 'user-1'

  function attempt(overrides: Partial<{ userId: string | null; explanationRequested: boolean; aiScore: number }> = {}) {
    return {
      userId: owner,
      explanationRequested: false,
      aiScore: 40,
      ...overrides,
    }
  }

  it('is eligible for a clearly failed attempt owned by the requester', () => {
    expect(evaluateConceptEligibility(attempt({ aiScore: 40 }), owner)).toEqual({
      eligible: true,
    })
  })

  describe('the 60-69 failing band qualifies (regression: was wrongly blocked at >= 60)', () => {
    it('is eligible at score 60', () => {
      expect(evaluateConceptEligibility(attempt({ aiScore: 60 }), owner)).toEqual({
        eligible: true,
      })
    })

    it('is eligible at score 69', () => {
      expect(evaluateConceptEligibility(attempt({ aiScore: 69 }), owner)).toEqual({
        eligible: true,
      })
    })
  })

  describe('passing scores are not eligible (nothing to explain)', () => {
    it('is not_failed at exactly 70 (the passing threshold)', () => {
      expect(evaluateConceptEligibility(attempt({ aiScore: 70 }), owner)).toEqual({
        eligible: false,
        error: 'not_failed',
      })
    })

    it('is not_failed at 85', () => {
      expect(evaluateConceptEligibility(attempt({ aiScore: 85 }), owner)).toEqual({
        eligible: false,
        error: 'not_failed',
      })
    })
  })

  it('returns not_found for a missing attempt', () => {
    expect(evaluateConceptEligibility(null, owner)).toEqual({
      eligible: false,
      error: 'not_found',
    })
  })

  it('returns not_found when the attempt has no owner', () => {
    expect(evaluateConceptEligibility(attempt({ userId: null }), owner)).toEqual({
      eligible: false,
      error: 'not_found',
    })
  })

  it('returns not_found when the attempt belongs to another user', () => {
    expect(evaluateConceptEligibility(attempt({ userId: 'someone-else' }), owner)).toEqual({
      eligible: false,
      error: 'not_found',
    })
  })

  it('returns already_requested when an explanation was already generated', () => {
    expect(
      evaluateConceptEligibility(attempt({ explanationRequested: true }), owner)
    ).toEqual({ eligible: false, error: 'already_requested' })
  })

  it('checks ownership before the already_requested and not_failed rules', () => {
    // A passing attempt owned by someone else must still read as not_found.
    expect(
      evaluateConceptEligibility(
        attempt({ userId: 'other', aiScore: 90, explanationRequested: true }),
        owner
      )
    ).toEqual({ eligible: false, error: 'not_found' })
  })
})

describe('buildConceptExplainerPrompt', () => {
  const baseInput = {
    exercise: {
      title: 'Bucles',
      description: 'Recorré un array.',
      evaluationRubric: 'usá un for',
    },
    userCode: 'for (;;) {}',
    technicalFeedback: ['El bucle no termina.'],
    lessonTheory: 'Un bucle repite instrucciones.',
  }

  it('includes the exercise title and the technical feedback', () => {
    const prompt = buildConceptExplainerPrompt(baseInput)
    expect(prompt).toContain('Bucles')
    expect(prompt).toContain('El bucle no termina.')
  })

  it('includes the optional hint line only when a hint is provided', () => {
    const without = buildConceptExplainerPrompt(baseInput)
    expect(without).not.toContain('Pista disponible:')

    const withHint = buildConceptExplainerPrompt({ ...baseInput, hint: 'Pensá en la condición.' })
    expect(withHint).toContain('Pista disponible: Pensá en la condición.')
  })

  it('truncates lesson theory longer than 1500 chars', () => {
    const longTheory = 'Concepto. '.repeat(400) // ~4000 chars
    const prompt = buildConceptExplainerPrompt({ ...baseInput, lessonTheory: longTheory })

    // The full theory must not be embedded verbatim.
    expect(prompt).not.toContain(longTheory)
  })
})
