import { prisma } from '@/lib/prisma'

export const CHAT_RATE_LIMIT_MAX_PER_HOUR = 20
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000 // 1 hour

/**
 * Result of a chat rate-limit check.
 * - `ok`: the request is within the limit and has been recorded.
 * - `rate_limited`: the user reached the hourly cap.
 * - `error`: the limit could not be verified (fail-closed — caller must deny).
 */
export type ChatRateLimitResult =
  | { status: 'ok' }
  | { status: 'rate_limited' }
  | { status: 'error' }

/**
 * Check the per-user hourly chat quota and record the current request.
 *
 * Fail-closed: if the underlying store is unavailable, this returns `error`
 * so the caller can deny the request instead of allowing uncapped AI usage.
 */
export async function checkAndRecordChatRateLimit(
  userId: string
): Promise<ChatRateLimitResult> {
  const windowStart = new Date(Date.now() - RATE_LIMIT_WINDOW_MS)

  try {
    const messageCount = await prisma.chatRateLimit.count({
      where: {
        userId,
        createdAt: { gte: windowStart },
      },
    })

    if (messageCount >= CHAT_RATE_LIMIT_MAX_PER_HOUR) {
      return { status: 'rate_limited' }
    }

    await prisma.chatRateLimit.create({
      data: { userId },
    })

    return { status: 'ok' }
  } catch (error) {
    console.error('Error in chat rate limit check:', error)
    return { status: 'error' }
  }
}
