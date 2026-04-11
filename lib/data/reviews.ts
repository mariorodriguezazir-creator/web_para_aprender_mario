import type { Prisma } from '@prisma/client'
import { cache } from 'react'

import { prisma } from '@/lib/prisma'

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
      where: { userId, nextReviewAt: { lte: now } },
    }),
    prisma.reviewCard.count({
      where: {
        userId,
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
