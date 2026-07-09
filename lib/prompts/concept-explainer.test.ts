import { describe, expect, it } from 'vitest'

import {
  buildConceptExplainerPrompt,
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
