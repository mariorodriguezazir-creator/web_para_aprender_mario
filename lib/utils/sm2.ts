export type SM2Quality = 0 | 3 | 4 | 5

export interface SM2Input {
  repetitions: number
  interval: number
  easeFactor: number
}

export interface SM2Output {
  repetitions: number
  interval: number
  easeFactor: number
  nextReviewAt: Date
  lastReviewAt: Date
}

/**
 * SM-2 Spaced Repetition Algorithm
 * quality: 0=Again (blackout), 3=Hard, 4=Good, 5=Easy
 */
export function calculateSM2(card: SM2Input, quality: SM2Quality): SM2Output {
  let { repetitions, interval, easeFactor } = card

  if (quality < 3) {
    repetitions = 0
    interval = 1
  } else {
    repetitions += 1

    if (repetitions === 1) {
      interval = 1
    } else if (repetitions === 2) {
      interval = 6
    } else {
      interval = Math.round(interval * easeFactor)
    }
  }

  easeFactor = Math.max(
    1.3,
    easeFactor + 0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)
  )

  const now = new Date()
  const nextReviewAt = new Date(now.getTime() + interval * 24 * 60 * 60 * 1000)

  return {
    repetitions,
    interval,
    easeFactor,
    nextReviewAt,
    lastReviewAt: now,
  }
}
