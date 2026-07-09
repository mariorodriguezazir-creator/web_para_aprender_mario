import { describe, expect, it } from 'vitest'

import { fallbackEvaluate } from './fallback'

describe('fallbackEvaluate', () => {
  describe('empty code', () => {
    it('returns a failing low score and uses the first hint', () => {
      const result = fallbackEvaluate('', { checks: ['usa <h1>'], hints: ['Empezá por el <h1>.'] })

      expect(result.passed).toBe(false)
      expect(result.score).toBe(30)
      expect(result.hint).toBe('Empezá por el <h1>.')
    })

    it('falls back to a default hint when none is provided', () => {
      const result = fallbackEvaluate('   ', { checks: ['usa <h1>'], hints: [] })

      expect(result.passed).toBe(false)
      expect(result.hint).toBeTruthy()
    })
  })

  describe('rubric without structured checks', () => {
    it('passes with a neutral score and a manual-review note', () => {
      const result = fallbackEvaluate('<h1>Hola</h1>', {})

      expect(result.passed).toBe(true)
      expect(result.score).toBe(55)
      expect(result.feedback.length).toBeGreaterThan(0)
    })
  })

  describe('check matching (tags)', () => {
    it('passes when all tag checks are satisfied', () => {
      const result = fallbackEvaluate('<h1>Hola</h1><p>Texto</p>', {
        checks: ['usa <h1>', 'incluí <p>'],
        hints: [],
      })

      expect(result.passed).toBe(true)
      expect(result.score).toBe(55)
    })

    it('fails when no checks match', () => {
      const result = fallbackEvaluate('<span>x</span>', {
        checks: ['usa <h1>', 'incluí <p>'],
        hints: ['Revisá la estructura.'],
      })

      expect(result.passed).toBe(false)
      expect(result.score).toBe(30)
    })

    it('fails at exactly 50% matched (ratio must be strictly > 0.5)', () => {
      const result = fallbackEvaluate('<h1>Hola</h1>', {
        checks: ['usa <h1>', 'incluí <p>'],
        hints: [],
      })

      expect(result.passed).toBe(false)
    })

    it('passes with a strict majority matched', () => {
      const result = fallbackEvaluate('<h1>Hola</h1><p>Texto</p>', {
        checks: ['usa <h1>', 'incluí <p>', 'agregá <span>'],
        hints: [],
      })

      // 2 of 3 = 0.66 > 0.5
      expect(result.passed).toBe(true)
    })
  })

  describe('check matching (quoted tokens and negation)', () => {
    it('matches a quoted token present in the code', () => {
      const result = fallbackEvaluate('const x = 1', { checks: ['usá "const"'], hints: [] })
      expect(result.passed).toBe(true)
    })

    it('satisfies a negated quoted token when the token is absent', () => {
      const result = fallbackEvaluate('const x = 1', { checks: ['no uses "var"'], hints: [] })
      expect(result.passed).toBe(true)
    })

    it('fails a negated quoted token when the token is present', () => {
      const result = fallbackEvaluate('var x = 1', { checks: ['no uses "var"'], hints: [] })
      expect(result.passed).toBe(false)
    })
  })

  describe('rubric parsing', () => {
    it('parses a JSON-string rubric', () => {
      const rubric = JSON.stringify({ checks: ['usa <h1>'], hints: ['pista'] })
      const result = fallbackEvaluate('<h1>Hola</h1>', rubric)
      expect(result.passed).toBe(true)
    })

    it('parses a CSV-string rubric when it is not valid JSON', () => {
      const result = fallbackEvaluate('<h1>Hola</h1><p>Texto</p>', 'usa <h1>, incluí <p>')
      expect(result.passed).toBe(true)
    })
  })
})
