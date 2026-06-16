'use client'

import { useCallback, useEffect, useState } from 'react'

import type { RateLimitState, RateLimitEntry } from '@/lib/types/chat'

const RATE_LIMIT = 20
const RATE_LIMIT_WINDOW = 60 * 60 * 1000

type UseRateLimitResult = {
  canSend: boolean
  messagesRemaining: number
  recordMessage: () => void
  resetAt: Date | null
}

const createDefaultState = (): RateLimitState => ({
  timestamps: [],
})

function getStorageKey(userId: string): string {
  return `chat_rate_limit_${userId}`
}

function isBrowser(): boolean {
  return typeof window !== 'undefined'
}

function parseStoredState(raw: string | null): RateLimitState {
  if (!raw) {
    return createDefaultState()
  }

  try {
    const parsed = JSON.parse(raw)

    if (Array.isArray(parsed)) {
      // Handle the array of RateLimitEntry directly as described in spec
      return {
        timestamps: parsed.filter(e => typeof e.timestamp === 'number').map(e => e.timestamp)
      }
    } else if (typeof parsed === 'object' && parsed !== null && 'timestamps' in parsed && Array.isArray(parsed.timestamps)) {
      return {
        timestamps: parsed.timestamps
      }
    }
  } catch {
    return createDefaultState()
  }

  return createDefaultState()
}

function normalizeState(state: RateLimitState, now: number): RateLimitState {
  const validTimestamps = state.timestamps.filter(ts => now - ts < RATE_LIMIT_WINDOW)
  if (validTimestamps.length !== state.timestamps.length) {
    return { timestamps: validTimestamps }
  }
  return state
}

function persistState(userId: string, state: RateLimitState): void {
  if (!isBrowser()) {
    return
  }

  // Spec says: array of { timestamp: number }
  const entries: RateLimitEntry[] = state.timestamps.map(ts => ({ timestamp: ts }))
  window.localStorage.setItem(getStorageKey(userId), JSON.stringify(entries))
}

function loadState(userId: string): RateLimitState {
  if (!isBrowser()) {
    return createDefaultState()
  }

  const rawState = parseStoredState(window.localStorage.getItem(getStorageKey(userId)))
  const nextState = normalizeState(rawState, Date.now())

  if (
    nextState.timestamps.length !== rawState.timestamps.length ||
    window.localStorage.getItem(getStorageKey(userId)) === null
  ) {
    persistState(userId, nextState)
  }

  return nextState
}

export function useRateLimit(userId: string | null): UseRateLimitResult {
  const [version, setVersion] = useState(0)

  useEffect(() => {
    if (!userId || !isBrowser()) {
      return
    }

    loadState(userId)
    setVersion((currentVersion) => currentVersion + 1)
  }, [userId])

  const currentState = userId ? loadState(userId) : createDefaultState()

  const recordMessage = useCallback(() => {
    if (!userId || !isBrowser()) {
      return
    }

    const currentState = loadState(userId)
    const nextState: RateLimitState = {
      timestamps: [...currentState.timestamps, Date.now()]
    }

    persistState(userId, nextState)
    setVersion((currentVersion) => currentVersion + 1)
  }, [userId])

  void version

  if (!userId) {
    return {
      canSend: false,
      messagesRemaining: 0,
      recordMessage,
      resetAt: null,
    }
  }

  const messagesRemaining = Math.max(RATE_LIMIT - currentState.timestamps.length, 0)
  const canSend = currentState.timestamps.length < RATE_LIMIT
  
  // resetAt is when the oldest timestamp in the window expires
  const oldestTimestamp = currentState.timestamps.length > 0 ? Math.min(...currentState.timestamps) : null
  const resetAt = canSend ? null : (oldestTimestamp ? new Date(oldestTimestamp + RATE_LIMIT_WINDOW) : new Date(Date.now() + RATE_LIMIT_WINDOW))

  return {
    canSend,
    messagesRemaining,
    recordMessage,
    resetAt,
  }
}
