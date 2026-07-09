import { describe, expect, it } from 'vitest'

import { calculateSM2, type SM2Input } from './sm2'

const MS_PER_DAY = 24 * 60 * 60 * 1000

const baseCard: SM2Input = {
  repetitions: 0,
  interval: 1,
  easeFactor: 2.5,
}

function daysBetween(from: Date, to: Date): number {
  return Math.round((to.getTime() - from.getTime()) / MS_PER_DAY)
}

describe('calculateSM2', () => {
  describe('failing quality (< 3) resets the card', () => {
    it('resets repetitions and interval on quality 0 (blackout)', () => {
      const result = calculateSM2(
        { repetitions: 5, interval: 40, easeFactor: 2.5 },
        0
      )

      expect(result.repetitions).toBe(0)
      expect(result.interval).toBe(1)
    })

    it('does not let easeFactor drop below the 1.3 floor', () => {
      const result = calculateSM2(
        { repetitions: 3, interval: 15, easeFactor: 1.3 },
        0
      )

      expect(result.easeFactor).toBe(1.3)
    })
  })

  describe('successful reps follow the SM-2 interval schedule', () => {
    it('first successful repetition sets interval to 1 day', () => {
      const result = calculateSM2(baseCard, 4)

      expect(result.repetitions).toBe(1)
      expect(result.interval).toBe(1)
    })

    it('second successful repetition sets interval to 6 days', () => {
      const result = calculateSM2(
        { repetitions: 1, interval: 1, easeFactor: 2.5 },
        4
      )

      expect(result.repetitions).toBe(2)
      expect(result.interval).toBe(6)
    })

    it('third+ repetition multiplies interval by the previous easeFactor', () => {
      const result = calculateSM2(
        { repetitions: 2, interval: 6, easeFactor: 2.5 },
        4
      )

      expect(result.repetitions).toBe(3)
      // interval uses the OLD easeFactor (2.5), before recomputation
      expect(result.interval).toBe(Math.round(6 * 2.5))
      expect(result.interval).toBe(15)
    })
  })

  describe('easeFactor adjustment per quality', () => {
    it('quality 5 (easy) increases easeFactor by 0.1', () => {
      const result = calculateSM2(baseCard, 5)
      expect(result.easeFactor).toBeCloseTo(2.6, 5)
    })

    it('quality 4 (good) leaves easeFactor unchanged', () => {
      const result = calculateSM2(baseCard, 4)
      expect(result.easeFactor).toBeCloseTo(2.5, 5)
    })

    it('quality 3 (hard) decreases easeFactor by 0.14', () => {
      const result = calculateSM2(baseCard, 3)
      expect(result.easeFactor).toBeCloseTo(2.36, 5)
    })
  })

  describe('scheduling dates', () => {
    it('sets nextReviewAt to interval days after now', () => {
      const before = Date.now()
      const result = calculateSM2(
        { repetitions: 2, interval: 6, easeFactor: 2.5 },
        4
      )

      expect(daysBetween(result.lastReviewAt, result.nextReviewAt)).toBe(
        result.interval
      )
      expect(result.lastReviewAt.getTime()).toBeGreaterThanOrEqual(before)
    })

    it('failed review is scheduled 1 day out', () => {
      const result = calculateSM2(
        { repetitions: 5, interval: 40, easeFactor: 2.5 },
        0
      )

      expect(daysBetween(result.lastReviewAt, result.nextReviewAt)).toBe(1)
    })
  })

  it('does not mutate the input card', () => {
    const input: SM2Input = { repetitions: 2, interval: 6, easeFactor: 2.5 }
    const snapshot = { ...input }

    calculateSM2(input, 5)

    expect(input).toEqual(snapshot)
  })
})
