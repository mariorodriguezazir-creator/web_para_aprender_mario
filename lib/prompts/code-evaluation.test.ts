import { describe, expect, it } from 'vitest'

import {
  buildEvaluationPrompt,
  validateEvaluationResponse,
  VISUAL_VERIFICATION_DISCLAIMER,
} from './code-evaluation'

function validRaw(overrides: Record<string, unknown> = {}) {
  return {
    score: 80,
    feedback: ['Buen uso de encabezados.', 'Estructura clara.'],
    passed: true,
    ...overrides,
  }
}

describe('validateEvaluationResponse', () => {
  it('accepts a valid response', () => {
    const result = validateEvaluationResponse(validRaw())

    expect(result.score).toBe(80)
    expect(result.feedback).toHaveLength(2)
    expect(result.passed).toBe(true)
  })

  describe('passed is always recomputed from score (never trusts the model)', () => {
    it('forces passed=false when score < 70 even if model says passed=true', () => {
      const result = validateEvaluationResponse(validRaw({ score: 50, passed: true }))
      expect(result.passed).toBe(false)
    })

    it('forces passed=true when score >= 70 even if model says passed=false', () => {
      const result = validateEvaluationResponse(validRaw({ score: 85, passed: false }))
      expect(result.passed).toBe(true)
    })

    it('treats exactly 70 as passing (boundary)', () => {
      const result = validateEvaluationResponse(validRaw({ score: 70, passed: false }))
      expect(result.passed).toBe(true)
    })

    it('treats 69 as failing (boundary)', () => {
      const result = validateEvaluationResponse(validRaw({ score: 69, passed: true }))
      expect(result.passed).toBe(false)
    })
  })

  describe('rejects malformed responses', () => {
    it('throws when input is not an object', () => {
      expect(() => validateEvaluationResponse('nope')).toThrow()
      expect(() => validateEvaluationResponse(null)).toThrow()
      expect(() => validateEvaluationResponse([])).toThrow()
    })

    it('throws when score is out of range or not a number', () => {
      expect(() => validateEvaluationResponse(validRaw({ score: -1 }))).toThrow()
      expect(() => validateEvaluationResponse(validRaw({ score: 101 }))).toThrow()
      expect(() => validateEvaluationResponse(validRaw({ score: NaN }))).toThrow()
      expect(() => validateEvaluationResponse(validRaw({ score: '80' }))).toThrow()
    })

    it('throws when feedback is empty or not an array of non-empty strings', () => {
      expect(() => validateEvaluationResponse(validRaw({ feedback: [] }))).toThrow()
      expect(() => validateEvaluationResponse(validRaw({ feedback: 'texto' }))).toThrow()
      expect(() => validateEvaluationResponse(validRaw({ feedback: ['ok', ''] }))).toThrow()
    })

    it('throws when passed is not a boolean', () => {
      expect(() => validateEvaluationResponse(validRaw({ passed: 'true' }))).toThrow()
    })

    it('throws when hint is present but empty', () => {
      expect(() => validateEvaluationResponse(validRaw({ hint: '   ' }))).toThrow()
    })

    it('accepts an optional valid hint', () => {
      const result = validateEvaluationResponse(validRaw({ score: 50, hint: 'Probá con <h1>.' }))
      expect(result.hint).toBe('Probá con <h1>.')
    })
  })
})

describe('buildEvaluationPrompt visual verification', () => {
  const exercise = {
    title: 'Encabezado principal',
    description: 'Agregá un <h1>.',
    evaluationRubric: { checks: ['usa <h1>'] },
  }

  it('includes the exercise title and description', () => {
    const prompt = buildEvaluationPrompt(exercise, '<h1>Hola</h1>')
    expect(prompt).toContain('Encabezado principal')
    expect(prompt).toContain('Agregá un <h1>.')
  })

  it('always includes the visual disclaimer rule', () => {
    const prompt = buildEvaluationPrompt(exercise, '<h1>Hola</h1>')
    expect(prompt).toContain(VISUAL_VERIFICATION_DISCLAIMER)
  })

  it('reports it CAN verify visual targets when fixture + selectors exist and none are missing', () => {
    const prompt = buildEvaluationPrompt(exercise, '<h1>Hola</h1>', {
      previewFixtureHtml: '<div id="root"></div>',
      targetSelectors: ['#root'],
      missingTargetSelectors: [],
    })
    expect(prompt).toContain('Puede verificar objetivos visuales concretos: sí')
  })

  it('reports it CANNOT verify visual targets when selectors are missing from the fixture', () => {
    const prompt = buildEvaluationPrompt(exercise, '<h1>Hola</h1>', {
      previewFixtureHtml: '<div id="root"></div>',
      targetSelectors: ['#root', '#missing'],
      missingTargetSelectors: ['#missing'],
    })
    expect(prompt).toContain('Puede verificar objetivos visuales concretos: no')
  })

  it('states no fixture metadata was provided when visualContext is absent', () => {
    const prompt = buildEvaluationPrompt(exercise, '<h1>Hola</h1>')
    expect(prompt).toContain('No se proveyó metadata de fixture')
  })
})
