'use server'

import { Prisma } from '@prisma/client'

import {
  clearBlock,
  getActiveBlock,
  getConsecutiveFailures,
  MAX_CONSECUTIVE_FAILURES,
  upsertBlock,
} from '@/lib/data/block'
import { isLevelUnlocked, verifyChallengeBlockStatus } from '@/lib/data/challenges'
import { fallbackEvaluate } from '@/lib/evaluation/fallback'
import { GEMINI_MODEL, getGeminiClient, withTimeout } from '@/lib/gemini'
import {
  buildEvaluationPrompt,
  EVALUATION_SCHEMA,
  validateEvaluationResponse,
} from '@/lib/prompts/code-evaluation'
import { prisma } from '@/lib/prisma'
import { createSupabaseServerClient } from '@/lib/supabase/server'
import { type ChallengeAttemptResult } from '@/lib/types/challenges'

function buildStoredFeedback(
  feedback: string[],
  options: {
    fallback: boolean
    passed: boolean
    score: number
    hint?: string
    error?: string
  }
): Prisma.InputJsonObject {
  return {
    feedback,
    fallback: options.fallback,
    passed: options.passed,
    score: options.score,
    ...(options.hint ? { hint: options.hint } : {}),
    ...(options.error ? { error: options.error } : {}),
  }
}

export async function submitChallengeAttempt(
  challengeId: string,
  code: string
): Promise<ChallengeAttemptResult> {
  const supabase = await createSupabaseServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return {
      success: false,
      error: 'auth_required',
    }
  }

  const activeBlock = await getActiveBlock(user.id, { challengeId })

  if (activeBlock) {
    return {
      success: false,
      error: 'challenge_blocked',
      unlocksAt: activeBlock.unlocksAt,
    }
  }

  if (code.trim().length === 0) {
    return {
      success: false,
      error: 'empty_code',
    }
  }

  const challenge = await prisma.challenge.findUnique({
    where: { id: challengeId },
    select: {
      id: true,
      moduleId: true,
      difficulty: true,
      title: true,
      description: true,
      evaluationRubric: true,
    },
  })

  if (!challenge) {
    return {
      success: false,
      error: 'challenge_not_found',
    }
  }

  const unlocked = await isLevelUnlocked(challenge.moduleId, challenge.difficulty, user.id)

  if (!unlocked) {
    return {
      success: false,
      error: 'level_locked',
    }
  }

  try {
    const prompt = buildEvaluationPrompt(challenge, code)
    const client = getGeminiClient()
    const model = client.getGenerativeModel({ model: GEMINI_MODEL })
    const result = await withTimeout(
      model.generateContent({
        contents: [
          {
            role: 'user',
            parts: [{ text: prompt }],
          },
        ],
        generationConfig: {
          responseMimeType: 'application/json',
          responseSchema: EVALUATION_SCHEMA,
        },
      })
    )

    const parsedResponse = JSON.parse(result.response.text()) as unknown
    const evaluation = validateEvaluationResponse(parsedResponse)
    const feedback = buildStoredFeedback(evaluation.feedback, {
      fallback: false,
      passed: evaluation.passed,
      score: evaluation.score,
      hint: evaluation.hint,
    })

    await prisma.challengeAttempt.create({
      data: {
        challengeId: challenge.id,
        userId: user.id,
        code,
        passed: evaluation.passed,
        aiScore: evaluation.score,
        aiFeedback: feedback,
      },
    })

    if (evaluation.passed) {
      await clearBlock(user.id, { challengeId: challenge.id })
    } else {
      const consecutiveFailures = await getConsecutiveFailures(user.id, {
        challengeId: challenge.id,
      })

      if (consecutiveFailures >= MAX_CONSECUTIVE_FAILURES) {
        await upsertBlock(user.id, { challengeId: challenge.id })
      }
    }

    return {
      success: true,
      passed: evaluation.passed,
      score: evaluation.score,
      feedback,
    }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown evaluation error'
    const fallbackResult = fallbackEvaluate(code, challenge.evaluationRubric)
    const feedback = buildStoredFeedback(fallbackResult.feedback, {
      fallback: true,
      passed: fallbackResult.passed,
      score: fallbackResult.score,
      hint: fallbackResult.hint,
      error: errorMessage,
    })

    await prisma.challengeAttempt.create({
      data: {
        challengeId: challenge.id,
        userId: user.id,
        code,
        passed: fallbackResult.passed,
        aiScore: fallbackResult.score,
        aiFeedback: feedback,
      },
    })

    if (fallbackResult.passed) {
      await clearBlock(user.id, { challengeId: challenge.id })
    } else {
      const consecutiveFailures = await getConsecutiveFailures(user.id, {
        challengeId: challenge.id,
      })

      if (consecutiveFailures >= MAX_CONSECUTIVE_FAILURES) {
        await upsertBlock(user.id, { challengeId: challenge.id })
      }
    }

    return {
      success: true,
      passed: fallbackResult.passed,
      score: fallbackResult.score,
      feedback,
    }
  }
}

export async function verifyChallengeAccess(
  challengeId: string
): Promise<{ allowed: boolean; reason?: string; unlocksAt?: Date }> {
  const supabase = await createSupabaseServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return {
      allowed: false,
      reason: 'auth_required',
    }
  }

  const challenge = await prisma.challenge.findUnique({
    where: { id: challengeId },
    select: {
      moduleId: true,
      difficulty: true,
    },
  })

  if (!challenge) {
    return {
      allowed: false,
      reason: 'challenge_not_found',
    }
  }

  const blockStatus = await verifyChallengeBlockStatus(challengeId, user.id)

  if (blockStatus.error) {
    return {
      allowed: false,
      reason: blockStatus.error,
      unlocksAt: blockStatus.unlocksAt,
    }
  }

  const unlocked = await isLevelUnlocked(challenge.moduleId, challenge.difficulty, user.id)

  if (!unlocked) {
    return {
      allowed: false,
      reason: 'level_locked',
    }
  }

  return { allowed: true }
}
