'use server'

import { Prisma } from '@prisma/client'

import { createSupabaseServerClient } from '@/lib/supabase/server'
import { createReviewCard } from '@/lib/data/reviews'
import { evaluateCode } from '@/lib/evaluation/evaluate-code'
import { GEMINI_MODEL, getGeminiClient, withTimeout } from '@/lib/gemini'
import { prisma } from '@/lib/prisma'
import {
  buildConceptExplainerPrompt,
  validateExplanationResponse,
} from '@/lib/prompts/concept-explainer'

export interface SaveAttemptInput {
  exerciseId: string
  lessonId: string
  code: string
  passed: boolean
}

export async function saveAttempt(data: SaveAttemptInput) {
  const supabase = await createSupabaseServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    throw new Error('Unauthorized')
  }

  return prisma.attempt.create({
    data: {
      exerciseId: data.exerciseId,
      lessonId: data.lessonId,
      userId: user.id,
      code: data.code,
      passed: data.passed,
      aiScore: 0,
      aiFeedback: {},
    },
  })
}

interface EvaluateAndSaveAttemptParams {
  exerciseId: string
  code: string
  exercise: {
    title: string
    description: string
    evaluationRubric: string
    previewFixtureHtml?: string | null
    targetSelectors?: string[]
  }
}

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

async function triggerFirstLessonCompletionReviewCard(userId: string, exerciseId: string) {
  const exercise = await prisma.exercise.findUnique({
    where: { id: exerciseId },
    select: {
      lessonId: true,
      lesson: {
        select: {
          exercises: {
            select: { id: true },
          },
        },
      },
    },
  })

  if (!exercise) {
    return
  }

  const totalExercises = exercise.lesson.exercises.length

  const passedExerciseIds = await prisma.attempt.findMany({
    where: {
      userId,
      passed: true,
      exercise: { lessonId: exercise.lessonId },
    },
    select: { exerciseId: true },
    distinct: ['exerciseId'],
  })

  if (passedExerciseIds.length >= totalExercises) {
    await createReviewCard(userId, exercise.lessonId)
  }
}

export interface EvaluateAndSaveAttemptResult {
  passed: boolean
  aiScore: number
  aiFeedback: Prisma.InputJsonObject
  attemptId: string
  explanationRequested: false
}

export async function evaluateAndSaveAttempt(
  params: EvaluateAndSaveAttemptParams
): Promise<EvaluateAndSaveAttemptResult> {
  const supabase = await createSupabaseServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    throw new Error('Unauthorized')
  }

  const exerciseRecord = await prisma.exercise.findUnique({
    where: { id: params.exerciseId },
    select: { lessonId: true },
  })

  if (!exerciseRecord) {
    throw new Error(`Exercise not found for id ${params.exerciseId}`)
  }

  const evaluation = await evaluateCode({
    code: params.code,
    exercise: params.exercise,
  })
  const aiFeedback = buildStoredFeedback(evaluation.feedback, {
    fallback: evaluation.fallback ?? false,
    passed: evaluation.passed,
    score: evaluation.score,
    hint: evaluation.hint,
  })

  const attempt = await prisma.attempt.create({
    data: {
      exerciseId: params.exerciseId,
      lessonId: exerciseRecord.lessonId,
      userId: user.id,
      code: params.code,
      passed: evaluation.passed,
      aiScore: evaluation.score,
      aiFeedback,
    },
  })

  if (evaluation.passed) {
    await triggerFirstLessonCompletionReviewCard(user.id, params.exerciseId)
  }

  return {
    passed: evaluation.passed,
    aiScore: evaluation.score,
    aiFeedback,
    attemptId: attempt.id,
    explanationRequested: false,
  }
}

export type ExplainConceptResult =
  | { success: true; explanation: string; explanationRequested: true }
  | {
      success: false
      error: 'unauthorized' | 'not_found' | 'already_requested' | 'not_failed' | 'server_error'
    }

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function extractFeedbackFromAttempt(aiFeedback: Prisma.JsonValue): string[] {
  if (!isRecord(aiFeedback)) {
    return []
  }

  const feedback = aiFeedback.feedback

  if (!Array.isArray(feedback)) {
    return []
  }

  return feedback.filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
}

export async function explainConcept(attemptId: string): Promise<ExplainConceptResult> {
  const supabase = await createSupabaseServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { success: false, error: 'unauthorized' }
  }

  const attempt = await prisma.attempt.findUnique({
    where: { id: attemptId },
    include: {
      exercise: {
        select: {
          title: true,
          description: true,
          evaluationRubric: true,
        },
      },
      lesson: {
        select: {
          theory: true,
        },
      },
    },
  })

  if (!attempt) {
    return { success: false, error: 'not_found' }
  }

  if (attempt.userId === null || attempt.userId !== user.id) {
    return { success: false, error: 'not_found' }
  }

  if (attempt.explanationRequested) {
    return { success: false, error: 'already_requested' }
  }

  if (attempt.aiScore >= 60) {
    return { success: false, error: 'not_failed' }
  }

  try {
    const prompt = buildConceptExplainerPrompt({
      exercise: attempt.exercise,
      userCode: attempt.code,
      technicalFeedback: extractFeedbackFromAttempt(attempt.aiFeedback),
      lessonTheory: attempt.lesson.theory,
    })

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
      })
    )

    const explanation = validateExplanationResponse(result.response.text())

    await prisma.attempt.update({
      where: { id: attemptId },
      data: { explanationRequested: true },
    })

    return {
      success: true,
      explanation,
      explanationRequested: true,
    }
  } catch {
    return { success: false, error: 'server_error' }
  }
}
