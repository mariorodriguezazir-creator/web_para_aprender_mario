'use server'

import { type Capstone, type CapstoneAttempt, Prisma } from '@prisma/client'
import { revalidatePath } from 'next/cache'

import {
  clearBlock,
  getActiveBlock,
  getConsecutiveFailures,
  MAX_CONSECUTIVE_FAILURES,
  upsertBlock,
} from '@/lib/data/block'
import {
  getCapstoneByModuleSlug,
  hasCompletedAllLessons,
} from '@/lib/data/capstone'
import { GEMINI_MODEL, getGeminiClient } from '@/lib/gemini'
import {
  buildCapstoneEvaluationPrompt,
  capstoneResponseSchema,
  validateAndNormalizeCapstoneResult,
} from '@/lib/prompts/capstone-evaluation'
import { prisma } from '@/lib/prisma'
import { createSupabaseServerClient } from '@/lib/supabase/server'
import { type CapstoneEvaluationResult } from '@/lib/types/capstone'

const CAPSTONE_TIMEOUT_MS = 20_000

function buildCriterionFallback(feedback: string) {
  return {
    score: 0,
    passed: false,
    feedback,
  }
}

function buildFallbackCapstoneResult(errorMessage: string): CapstoneEvaluationResult {
  const feedback = 'La evaluación automática no se pudo completar. Revisá el código y probá de nuevo.'

  return {
    functionality: buildCriterionFallback(feedback),
    codeQuality: buildCriterionFallback(feedback),
    architecture: buildCriterionFallback(feedback),
    bestPractices: buildCriterionFallback(feedback),
    errorHandling: buildCriterionFallback(feedback),
    documentation: buildCriterionFallback(feedback),
    performance: buildCriterionFallback(feedback),
    accessibility: buildCriterionFallback(feedback),
    totalScore: 0,
    overallFeedback: `Evaluación parcialmente completada: ${errorMessage}`,
    passed: false,
  }
}

async function withCapstoneTimeout<T>(promise: Promise<T>): Promise<T> {
  let timeoutId: ReturnType<typeof setTimeout> | undefined

  try {
    return await Promise.race([
      promise,
      new Promise<T>((_, reject) => {
        timeoutId = setTimeout(() => {
          reject(new Error(`Gemini request timed out after ${CAPSTONE_TIMEOUT_MS}ms`))
        }, CAPSTONE_TIMEOUT_MS)
      }),
    ])
  } finally {
    if (timeoutId) {
      clearTimeout(timeoutId)
    }
  }
}

export async function evaluateCapstone(
  capstoneId: string,
  code: string
): Promise<{ success: boolean; result?: CapstoneEvaluationResult; error?: string; unlocksAt?: Date }> {
  const supabase = await createSupabaseServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return {
      success: false,
      error: 'Tenés que iniciar sesión para enviar un capstone.',
    }
  }

  if (code.trim().length === 0) {
    return {
      success: false,
      error: 'No se puede evaluar un capstone sin código.',
    }
  }

  const capstone = await prisma.capstone.findUnique({
    where: { id: capstoneId },
  })

  if (!capstone) {
    return {
      success: false,
      error: 'No encontramos el capstone solicitado.',
    }
  }

  const activeBlock = await getActiveBlock(user.id, { capstoneId: capstone.id })

  if (activeBlock) {
    return {
      success: false,
      error: 'capstone_blocked',
      unlocksAt: activeBlock.unlocksAt,
    }
  }

  let normalizedResult: CapstoneEvaluationResult

  try {
    const prompt = buildCapstoneEvaluationPrompt({
      brief: capstone.brief,
      code,
      language: capstone.language,
    })

    const client = getGeminiClient()
    const model = client.getGenerativeModel({ model: GEMINI_MODEL })
    const response = await withCapstoneTimeout(
      model.generateContent({
        contents: [
          {
            role: 'user',
            parts: [{ text: prompt }],
          },
        ],
        generationConfig: {
          responseMimeType: 'application/json',
          responseSchema: capstoneResponseSchema,
        },
      })
    )

    normalizedResult = validateAndNormalizeCapstoneResult(
      JSON.parse(response.response.text()) as unknown
    )
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown capstone evaluation error'
    normalizedResult = buildFallbackCapstoneResult(message)
  }

  await prisma.capstoneAttempt.create({
    data: {
      capstoneId: capstone.id,
      userId: user.id,
      code,
      totalScore: normalizedResult.totalScore,
      passed: normalizedResult.passed,
      aiFeedback: normalizedResult as unknown as Prisma.InputJsonValue,
    },
  })

  if (normalizedResult.passed) {
    await clearBlock(user.id, { capstoneId: capstone.id })
    revalidatePath('/', 'layout')
  } else {
    const consecutiveFailures = await getConsecutiveFailures(user.id, {
      capstoneId: capstone.id,
    })

    if (consecutiveFailures >= MAX_CONSECUTIVE_FAILURES) {
      await upsertBlock(user.id, { capstoneId: capstone.id })
    }
  }

  return {
    success: true,
    result: normalizedResult,
  }
}

export async function getCapstoneStatus(moduleSlug: string): Promise<{
  success: boolean
  capstone: Capstone | null
  hasPassed: boolean
  bestAttempt: CapstoneAttempt | null
  attempts: number
  completedAllLessons: boolean
  error?: string
}> {
  const supabase = await createSupabaseServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return {
      success: false,
      capstone: null,
      hasPassed: false,
      bestAttempt: null,
      attempts: 0,
      completedAllLessons: false,
      error: 'Tenés que iniciar sesión para ver el estado del capstone.',
    }
  }

  const [status, completedAllLessons] = await Promise.all([
    getCapstoneByModuleSlug(moduleSlug, user.id),
    hasCompletedAllLessons(moduleSlug, user.id),
  ])

  return {
    success: true,
    capstone: status.capstone,
    hasPassed: status.hasPassed,
    bestAttempt: status.bestAttempt,
    attempts: status.attempts,
    completedAllLessons,
  }
}
