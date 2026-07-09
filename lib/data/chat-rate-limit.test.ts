import { beforeEach, describe, expect, it, vi } from 'vitest'

import {
  CHAT_RATE_LIMIT_MAX_PER_HOUR,
  checkAndRecordChatRateLimit,
} from './chat-rate-limit'

vi.mock('@/lib/prisma', () => ({
  prisma: {
    chatRateLimit: {
      count: vi.fn(),
      create: vi.fn(),
    },
  },
}))

import { prisma } from '@/lib/prisma'

const count = vi.mocked(prisma.chatRateLimit.count)
const create = vi.mocked(prisma.chatRateLimit.create)

beforeEach(() => {
  vi.clearAllMocks()
  vi.spyOn(console, 'error').mockImplementation(() => {})
})

describe('checkAndRecordChatRateLimit', () => {
  it('returns ok and records the request when under the limit', async () => {
    count.mockResolvedValue(5 as never)
    create.mockResolvedValue({} as never)

    const result = await checkAndRecordChatRateLimit('user-1')

    expect(result).toEqual({ status: 'ok' })
    expect(create).toHaveBeenCalledWith({ data: { userId: 'user-1' } })
  })

  it('returns rate_limited and does NOT record when at the cap', async () => {
    count.mockResolvedValue(CHAT_RATE_LIMIT_MAX_PER_HOUR as never)

    const result = await checkAndRecordChatRateLimit('user-1')

    expect(result).toEqual({ status: 'rate_limited' })
    expect(create).not.toHaveBeenCalled()
  })

  it('allows exactly the last request under the cap (boundary)', async () => {
    count.mockResolvedValue((CHAT_RATE_LIMIT_MAX_PER_HOUR - 1) as never)
    create.mockResolvedValue({} as never)

    const result = await checkAndRecordChatRateLimit('user-1')

    expect(result).toEqual({ status: 'ok' })
    expect(create).toHaveBeenCalledOnce()
  })

  it('fails closed (error) when the count query throws', async () => {
    count.mockRejectedValue(new Error('db down') as never)

    const result = await checkAndRecordChatRateLimit('user-1')

    expect(result).toEqual({ status: 'error' })
    expect(create).not.toHaveBeenCalled()
  })

  it('fails closed (error) when recording the request throws', async () => {
    count.mockResolvedValue(3 as never)
    create.mockRejectedValue(new Error('write failed') as never)

    const result = await checkAndRecordChatRateLimit('user-1')

    expect(result).toEqual({ status: 'error' })
  })

  it('counts only requests within the last hour, scoped to the user', async () => {
    count.mockResolvedValue(0 as never)
    create.mockResolvedValue({} as never)
    const before = Date.now()

    await checkAndRecordChatRateLimit('user-42')

    expect(count).toHaveBeenCalledTimes(1)
    const arg = count.mock.calls[0][0] as {
      where: { userId: string; createdAt: { gte: Date } }
    }
    expect(arg.where.userId).toBe('user-42')

    const windowStart = arg.where.createdAt.gte.getTime()
    const elapsed = before - windowStart
    // Window should be ~1 hour (allow a small execution delta).
    expect(elapsed).toBeGreaterThanOrEqual(60 * 60 * 1000 - 1000)
    expect(elapsed).toBeLessThanOrEqual(60 * 60 * 1000 + 1000)
  })
})
