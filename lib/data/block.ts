import { prisma } from '@/lib/prisma'

const BLOCK_DURATION_MS = 2 * 60 * 60 * 1000 // 2 hours
const MAX_CONSECUTIVE_FAILURES = 3

/**
 * Get active (non-expired) block for a user on a specific challenge or capstone.
 * Returns null if no block or block is expired.
 */
export async function getActiveBlock(
  userId: string,
  options: { challengeId?: string; capstoneId?: string }
): Promise<{ id: string; unlocksAt: Date } | null> {
  const { challengeId, capstoneId } = options
  const now = new Date()

  if (!challengeId && !capstoneId) {
    return null
  }

  const block = await prisma.blockEvent.findFirst({
    where: {
      userId,
      ...(challengeId ? { challengeId } : {}),
      ...(capstoneId ? { capstoneId } : {}),
      unlocksAt: { gt: now },
    },
    select: { id: true, unlocksAt: true },
  })

  return block
}

/**
 * Count consecutive failures for a user on a specific challenge or capstone.
 * Stops counting when it finds a passed attempt.
 */
export async function getConsecutiveFailures(
  userId: string,
  options: { challengeId?: string; capstoneId?: string }
): Promise<number> {
  const { challengeId, capstoneId } = options

  if (challengeId) {
    const attempts = await prisma.challengeAttempt.findMany({
      where: { userId, challengeId },
      orderBy: { createdAt: 'desc' },
      select: { passed: true },
    })

    let count = 0
    for (const attempt of attempts) {
      if (attempt.passed) break
      count++
    }
    return count
  }

  if (capstoneId) {
    const attempts = await prisma.capstoneAttempt.findMany({
      where: { userId, capstoneId },
      orderBy: { createdAt: 'desc' },
      select: { passed: true },
    })

    let count = 0
    for (const attempt of attempts) {
      if (attempt.passed) break
      count++
    }
    return count
  }

  return 0
}

/**
 * Create or update a block for a user on a challenge or capstone.
 */
export async function upsertBlock(
  userId: string,
  options: { challengeId?: string; capstoneId?: string }
): Promise<void> {
  const { challengeId, capstoneId } = options
  const unlocksAt = new Date(Date.now() + BLOCK_DURATION_MS)

  if (challengeId) {
    await prisma.blockEvent.upsert({
      where: {
        userId_challengeId: { userId, challengeId },
      },
      update: { unlocksAt, updatedAt: new Date() },
      create: { userId, challengeId, unlocksAt },
    })
    return
  }

  if (capstoneId) {
    await prisma.blockEvent.upsert({
      where: {
        userId_capstoneId: { userId, capstoneId },
      },
      update: { unlocksAt, updatedAt: new Date() },
      create: { userId, capstoneId, unlocksAt },
    })
    return
  }
}

/**
 * Clear an active block (e.g., when user passes after retrying).
 */
export async function clearBlock(
  userId: string,
  options: { challengeId?: string; capstoneId?: string }
): Promise<void> {
  const { challengeId, capstoneId } = options

  if (challengeId) {
    await prisma.blockEvent.deleteMany({
      where: { userId, challengeId },
    })
    return
  }

  if (capstoneId) {
    await prisma.blockEvent.deleteMany({
      where: { userId, capstoneId },
    })
    return
  }
}

export { MAX_CONSECUTIVE_FAILURES }
