import { DifficultyLevel, type Prisma } from '@prisma/client'

import { getActiveBlock } from '@/lib/data/block'
import { isCapstonePassedForModule } from '@/lib/data/capstone'
import { prisma } from '@/lib/prisma'
import type {
  ChallengeHubData,
  ChallengeWithStatus,
  DifficultySection,
} from '@/lib/types/challenges'

const DIFFICULTY_FLOW: DifficultyLevel[] = [
  DifficultyLevel.JUNIOR,
  DifficultyLevel.MID,
  DifficultyLevel.SENIOR,
]

type ChallengeWithAttempts = Prisma.ChallengeGetPayload<{
  include: {
    attempts: {
      where: { userId: string }
      orderBy: [{ passed: 'desc' }, { aiScore: 'desc' }, { createdAt: 'desc' }]
    }
  }
}>

async function hasPassedAllChallengesOfDifficulty(
  moduleId: string,
  difficulty: DifficultyLevel,
  userId: string
): Promise<boolean> {
  const [total, passed] = await Promise.all([
    prisma.challenge.count({
      where: {
        moduleId,
        difficulty,
      },
    }),
    prisma.challenge.count({
      where: {
        moduleId,
        difficulty,
        attempts: {
          some: {
            userId,
            passed: true,
          },
        },
      },
    }),
  ])

  return total > 0 && total === passed
}

function buildChallengeStatus(
  challenge: ChallengeWithAttempts,
  isUnlocked: boolean
): ChallengeWithStatus {
  const passedAttempt = challenge.attempts.find((attempt) => attempt.passed)
  const bestScore = challenge.attempts.reduce<number | null>((best, attempt) => {
    if (attempt.aiScore === null) {
      return best
    }

    return best === null || attempt.aiScore > best ? attempt.aiScore : best
  }, null)

  let status: ChallengeWithStatus['status']

  if (!isUnlocked) {
    status = 'locked'
  } else if (passedAttempt) {
    status = 'passed'
  } else if (challenge.attempts.length > 0) {
    status = 'in_progress'
  } else {
    status = 'available'
  }

  return {
    id: challenge.id,
    title: challenge.title,
    description: challenge.description,
    starterCode: challenge.starterCode,
    evaluationRubric: challenge.evaluationRubric,
    language: challenge.language,
    order: challenge.order,
    difficulty: challenge.difficulty,
    status,
    bestScore,
    attempts: challenge.attempts.length,
  }
}

function hasPassedAllChallenges(challenges: ChallengeWithAttempts[]): boolean {
  return (
    challenges.length > 0 &&
    challenges.every((challenge) => challenge.attempts.some((attempt) => attempt.passed))
  )
}

export async function isLevelUnlocked(
  moduleId: string,
  difficulty: DifficultyLevel,
  userId: string
): Promise<boolean> {
  if (difficulty === DifficultyLevel.JUNIOR) {
    return isCapstonePassedForModule(moduleId, userId)
  }

  if (difficulty === DifficultyLevel.MID) {
    return hasPassedAllChallengesOfDifficulty(moduleId, DifficultyLevel.JUNIOR, userId)
  }

  return hasPassedAllChallengesOfDifficulty(moduleId, DifficultyLevel.MID, userId)
}

export async function getChallengeHubData(
  moduleSlug: string,
  userId: string
): Promise<ChallengeHubData | null> {
  const [module, capstonePassed] = await Promise.all([
    prisma.module.findUnique({
      where: { slug: moduleSlug },
      select: {
        id: true,
        slug: true,
        title: true,
        color: true,
        challenges: {
          orderBy: [{ difficulty: 'asc' }, { order: 'asc' }],
          include: {
            attempts: {
              where: { userId },
              orderBy: [{ passed: 'desc' }, { aiScore: 'desc' }, { createdAt: 'desc' }],
            },
          },
        },
      },
    }),
    prisma.capstoneAttempt.findFirst({
      where: {
        userId,
        passed: true,
        capstone: {
          module: {
            slug: moduleSlug,
          },
        },
      },
      select: { id: true },
    }),
  ])

  if (!module) {
    return null
  }

  const juniorChallenges = module.challenges.filter(
    (challenge) => challenge.difficulty === DifficultyLevel.JUNIOR
  )
  const midChallenges = module.challenges.filter(
    (challenge) => challenge.difficulty === DifficultyLevel.MID
  )

  const unlockMap: Record<DifficultyLevel, boolean> = {
    [DifficultyLevel.JUNIOR]: Boolean(capstonePassed),
    [DifficultyLevel.MID]: hasPassedAllChallenges(juniorChallenges),
    [DifficultyLevel.SENIOR]: hasPassedAllChallenges(midChallenges),
  }

  const sections = DIFFICULTY_FLOW.map((difficulty): DifficultySection => {
      const isUnlocked = unlockMap[difficulty]
      const difficultyChallenges = module.challenges.filter(
        (challenge) => challenge.difficulty === difficulty
      )

      const challenges = difficultyChallenges.map((challenge) =>
        buildChallengeStatus(challenge, isUnlocked)
      )

      return {
        difficulty,
        isUnlocked,
        total: challenges.length,
        passed: challenges.filter((challenge) => challenge.status === 'passed').length,
        challenges,
      }
    })

  return {
    module: {
      id: module.id,
      slug: module.slug,
      title: module.title,
      color: module.color,
    },
    sections,
  }
}

export async function getChallengeWithUserStatus(
  challengeId: string,
  userId: string
): Promise<ChallengeWithStatus | null> {
  const challenge = await prisma.challenge.findUnique({
    where: { id: challengeId },
    include: {
      attempts: {
        where: { userId },
        orderBy: [{ passed: 'desc' }, { aiScore: 'desc' }, { createdAt: 'desc' }],
      },
    },
  })

  if (!challenge) {
    return null
  }

  const unlocked = await isLevelUnlocked(challenge.moduleId, challenge.difficulty, userId)

  return buildChallengeStatus(challenge, unlocked)
}

export async function verifyChallengeBlockStatus(challengeId: string, userId: string): Promise<{
  error?: 'challenge_blocked'
  unlocksAt?: Date
}> {
  const block = await getActiveBlock(userId, { challengeId })

  if (block) {
    return { error: 'challenge_blocked', unlocksAt: block.unlocksAt }
  }

  return {}
}
