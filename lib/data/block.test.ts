import { beforeEach, describe, expect, it, vi } from 'vitest'

import { getConsecutiveFailures, MAX_CONSECUTIVE_FAILURES } from './block'

vi.mock('@/lib/prisma', () => ({
  prisma: {
    challengeAttempt: { findMany: vi.fn() },
    capstoneAttempt: { findMany: vi.fn() },
  },
}))

// Imported after the mock so we get the mocked instance.
import { prisma } from '@/lib/prisma'

const challengeFindMany = vi.mocked(prisma.challengeAttempt.findMany)
const capstoneFindMany = vi.mocked(prisma.capstoneAttempt.findMany)

// Attempts are returned newest-first (orderBy createdAt desc) by the query.
function attempts(...passedFlags: boolean[]) {
  return passedFlags.map((passed) => ({ passed }))
}

beforeEach(() => {
  vi.clearAllMocks()
})

describe('getConsecutiveFailures', () => {
  it('exposes a threshold of 3', () => {
    expect(MAX_CONSECUTIVE_FAILURES).toBe(3)
  })

  it('returns 0 when neither challengeId nor capstoneId is provided', async () => {
    const count = await getConsecutiveFailures('user-1', {})

    expect(count).toBe(0)
    expect(challengeFindMany).not.toHaveBeenCalled()
    expect(capstoneFindMany).not.toHaveBeenCalled()
  })

  describe('challenge attempts', () => {
    it('counts leading failures and stops at the first passed attempt', async () => {
      // newest-first: fail, fail, pass, fail
      challengeFindMany.mockResolvedValue(
        attempts(false, false, true, false) as never
      )

      const count = await getConsecutiveFailures('user-1', {
        challengeId: 'ch-1',
      })

      expect(count).toBe(2)
    })

    it('returns 0 when the most recent attempt passed', async () => {
      challengeFindMany.mockResolvedValue(attempts(true, false, false) as never)

      const count = await getConsecutiveFailures('user-1', {
        challengeId: 'ch-1',
      })

      expect(count).toBe(0)
    })

    it('counts every attempt when none passed', async () => {
      challengeFindMany.mockResolvedValue(
        attempts(false, false, false, false) as never
      )

      const count = await getConsecutiveFailures('user-1', {
        challengeId: 'ch-1',
      })

      expect(count).toBe(4)
    })

    it('returns 0 when there are no attempts', async () => {
      challengeFindMany.mockResolvedValue([] as never)

      const count = await getConsecutiveFailures('user-1', {
        challengeId: 'ch-1',
      })

      expect(count).toBe(0)
    })

    it('scopes the query to the user and challenge, newest-first', async () => {
      challengeFindMany.mockResolvedValue(attempts(false) as never)

      await getConsecutiveFailures('user-1', { challengeId: 'ch-1' })

      expect(challengeFindMany).toHaveBeenCalledWith({
        where: { userId: 'user-1', challengeId: 'ch-1' },
        orderBy: { createdAt: 'desc' },
        select: { passed: true },
      })
    })
  })

  describe('capstone attempts', () => {
    it('counts leading failures and stops at the first passed attempt', async () => {
      capstoneFindMany.mockResolvedValue(attempts(false, false, false, true) as never)

      const count = await getConsecutiveFailures('user-1', {
        capstoneId: 'cap-1',
      })

      expect(count).toBe(3)
    })

    it('reaches the block threshold after 3 consecutive failures', async () => {
      capstoneFindMany.mockResolvedValue(attempts(false, false, false) as never)

      const count = await getConsecutiveFailures('user-1', {
        capstoneId: 'cap-1',
      })

      expect(count).toBeGreaterThanOrEqual(MAX_CONSECUTIVE_FAILURES)
    })
  })
})
