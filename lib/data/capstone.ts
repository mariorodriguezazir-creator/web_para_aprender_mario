import { type CapstoneAttempt, type Prisma } from '@prisma/client'
import { cache } from 'react'

import {
  type ModuleWithLessons,
  getModuleBySlug,
  getProgress,
} from '@/lib/data/curriculum'
import { prisma } from '@/lib/prisma'

/**
 * Fetches ALL passed capstone module IDs for a user in a single query,
 * without filtering by moduleIds. Cached per request via React cache()
 * so multiple callers (homepage + sidebar) deduplicate automatically.
 */
export const getAllPassedCapstoneModuleIds = cache(async (userId: string): Promise<Set<string>> => {
  const passedAttempts = await prisma.capstoneAttempt.findMany({
    where: {
      userId,
      passed: true,
    },
    select: {
      capstone: {
        select: {
          moduleId: true,
        },
      },
    },
    distinct: ['capstoneId'],
  })

  return new Set(passedAttempts.map((attempt) => attempt.capstone.moduleId))
})

type CapstoneWithModule = Prisma.CapstoneGetPayload<{
  include: {
    module: {
      include: {
        lessons: {
          orderBy: {
            order: 'asc'
          }
          include: {
            exercises: {
              orderBy: [{ type: 'asc' }, { order: 'asc' }]
            }
          }
        }
      }
    }
  }
}>

type HasCompletedAllLessonsOptions = {
  module?: ModuleWithLessons
  progress?: Awaited<ReturnType<typeof getProgress>>
}

export async function getCapstoneByModuleSlug(
  moduleSlug: string,
  userId: string | null
): Promise<{
  capstone: CapstoneWithModule | null
  hasPassed: boolean
  bestAttempt: CapstoneAttempt | null
  attempts: number
}> {
  const capstone = await prisma.capstone.findFirst({
    where: {
      module: {
        slug: moduleSlug,
      },
    },
    include: {
      module: {
        include: {
          lessons: {
            orderBy: {
              order: 'asc',
            },
            include: {
              exercises: {
                orderBy: [{ type: 'asc' }, { order: 'asc' }],
              },
            },
          },
        },
      },
    },
  })

  if (!capstone || !userId) {
    return {
      capstone,
      hasPassed: false,
      bestAttempt: null,
      attempts: 0,
    }
  }

  // orderBy [passed desc, totalScore desc] guarantees the best passed attempt comes first
  // so bestAttempt?.passed === true iff the user has ever passed — no extra query needed
  const [bestAttempt, attempts] = await Promise.all([
    prisma.capstoneAttempt.findFirst({
      where: {
        capstoneId: capstone.id,
        userId,
      },
      orderBy: [{ passed: 'desc' }, { totalScore: 'desc' }, { createdAt: 'desc' }],
    }),
    prisma.capstoneAttempt.count({
      where: {
        capstoneId: capstone.id,
        userId,
      },
    }),
  ])

  return {
    capstone,
    hasPassed: Boolean(bestAttempt?.passed),
    bestAttempt,
    attempts,
  }
}

export async function isCapstonePassedForModule(
  moduleId: string,
  userId: string
): Promise<boolean> {
  const attempt = await prisma.capstoneAttempt.findFirst({
    where: {
      userId,
      passed: true,
      capstone: {
        moduleId,
      },
    },
    select: { id: true },
  })

  return Boolean(attempt)
}

export async function getCapstonePassedSet(
  moduleIds: string[],
  userId: string
): Promise<Set<string>> {
  if (moduleIds.length === 0) {
    return new Set<string>()
  }

  const allPassed = await getAllPassedCapstoneModuleIds(userId)

  // Filter to only the requested moduleIds (same contract as before, but deduped via cache)
  return new Set(moduleIds.filter((id) => allPassed.has(id)))
}

export async function hasCompletedAllLessons(
  moduleSlug: string,
  userId: string,
  options?: HasCompletedAllLessonsOptions
): Promise<boolean> {
  const moduleData = options?.module ?? (await getModuleBySlug(moduleSlug))

  if (!moduleData) {
    return false
  }

  const progress = options?.progress ?? (await getProgress([moduleData], userId))
  const moduleProgress = progress.modules[0]

  if (!moduleProgress) {
    return false
  }

  return (
    moduleProgress.totalLessons > 0 &&
    moduleProgress.completedLessons === moduleProgress.totalLessons
  )
}
