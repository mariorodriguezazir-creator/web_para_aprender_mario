import type { Exercise, Prisma, ReviewCard } from '@prisma/client'
import { cache } from 'react'

import { prisma } from '@/lib/prisma'
import { calculateSM2 } from '@/lib/utils/sm2'
import type { SM2Quality } from '@/lib/utils/sm2'

export const REVIEW_MASTERY_THRESHOLD = Number.parseInt(
  process.env.REVIEW_MASTERY_THRESHOLD ?? '5',
  10
)

function getReviewMasteryThreshold(): number {
  return Number.isFinite(REVIEW_MASTERY_THRESHOLD) && REVIEW_MASTERY_THRESHOLD > 0
    ? REVIEW_MASTERY_THRESHOLD
    : 5
}

export type ReviewCardWithLesson = Prisma.ReviewCardGetPayload<{
  include: {
    lesson: {
      include: {
        module: true
      }
    }
  }
}>

export async function getReviewQueue(userId: string): Promise<ReviewCardWithLesson[]> {
  return prisma.reviewCard.findMany({
    where: {
      userId,
      dominated: false,
      nextReviewAt: { lte: new Date() },
    },
    include: {
      lesson: {
        include: {
          module: true,
        },
      },
    },
    orderBy: { nextReviewAt: 'asc' },
  })
}

export async function getDominatedReviewCards(
  userId: string
): Promise<ReviewCardWithLesson[]> {
  return prisma.reviewCard.findMany({
    where: {
      userId,
      dominated: true,
    },
    include: {
      lesson: {
        include: {
          module: true,
        },
      },
    },
    orderBy: [{ dominatedAt: 'desc' }, { updatedAt: 'desc' }],
  })
}

export interface ReviewStats {
  totalCards: number
  dueToday: number
  upcoming7Days: number
}

export const getReviewStats = cache(async (userId: string): Promise<ReviewStats> => {
  const now = new Date()
  const in7Days = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000)

  const [totalCards, dueToday, upcoming7Days] = await Promise.all([
    prisma.reviewCard.count({ where: { userId } }),
    prisma.reviewCard.count({
      where: { userId, dominated: false, nextReviewAt: { lte: now } },
    }),
    prisma.reviewCard.count({
      where: {
        userId,
        dominated: false,
        nextReviewAt: { gt: now, lte: in7Days },
      },
    }),
  ])

  return { totalCards, dueToday, upcoming7Days }
})

export async function createReviewCard(userId: string, lessonId: string): Promise<void> {
  await prisma.reviewCard.upsert({
    where: {
      userId_lessonId: { userId, lessonId },
    },
    create: {
      userId,
      lessonId,
      repetitions: 0,
      interval: 1,
      easeFactor: 2.5,
      nextReviewAt: new Date(),
    },
    update: {},
  })
}

export async function updateReviewCard(
  cardId: string,
  updates: {
    repetitions: number
    interval: number
    easeFactor: number
    nextReviewAt: Date
    lastReviewAt: Date
  }
): Promise<void> {
  await prisma.reviewCard.update({
    where: { id: cardId },
    data: updates,
  })
}

export function selectReviewExercise<TExercise extends Pick<Exercise, 'id'>>(
  exercises: TExercise[],
  card: Pick<ReviewCard, 'lastReviewedExerciseId' | 'lastReviewQuality'>
): TExercise {
  if (exercises.length === 0) {
    throw new Error('selectReviewExercise requires at least one exercise')
  }

  const shouldRotate =
    card.lastReviewQuality !== null &&
    card.lastReviewQuality >= 4 &&
    card.lastReviewedExerciseId !== null &&
    exercises.length > 1

  const pool = shouldRotate
    ? exercises.filter((exercise) => exercise.id !== card.lastReviewedExerciseId)
    : exercises

  const selectionPool = pool.length > 0 ? pool : exercises

  return selectionPool[Math.floor(Math.random() * selectionPool.length)]
}

export async function updateReviewCardAfterRating(
  cardId: string,
  exerciseId: string | null,
  quality: SM2Quality
): Promise<{ nextReviewAt: Date; dominated: boolean }> {
  return prisma.$transaction(async (tx) => {
    const card = await tx.reviewCard.findUniqueOrThrow({
      where: { id: cardId },
      select: {
        repetitions: true,
        interval: true,
        easeFactor: true,
        dominatedAt: true,
        successfulReviewStreak: true,
      },
    })

    const sm2Result = calculateSM2(
      {
        repetitions: card.repetitions,
        interval: card.interval,
        easeFactor: card.easeFactor,
      },
      quality
    )

    const successfulReviewStreak =
      quality >= 4 ? card.successfulReviewStreak + 1 : 0
    const mastered = successfulReviewStreak >= getReviewMasteryThreshold()

    const updatedCard = await tx.reviewCard.update({
      where: { id: cardId },
      data: {
        ...sm2Result,
        successfulReviewStreak,
        dominated: mastered,
        dominatedAt: mastered ? card.dominatedAt ?? sm2Result.lastReviewAt : null,
        lastReviewedExerciseId: exerciseId,
        lastReviewQuality: quality,
      },
      select: {
        nextReviewAt: true,
        dominated: true,
      },
    })

    return updatedCard
  })
}

export async function getReviewCardByLesson(
  userId: string,
  lessonId: string
): Promise<ReviewCardWithLesson | null> {
  return prisma.reviewCard.findUnique({
    where: {
      userId_lessonId: { userId, lessonId },
    },
    include: {
      lesson: {
        include: {
          module: true,
        },
      },
    },
  })
}
