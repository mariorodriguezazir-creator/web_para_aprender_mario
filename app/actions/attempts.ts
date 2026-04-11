'use server'

import { Prisma } from '@prisma/client'

import { createSupabaseServerClient } from '@/lib/supabase/server'
import { fallbackEvaluate } from '@/lib/evaluation/fallback'
import { GEMINI_MODEL, getGeminiClient, withTimeout } from '@/lib/gemini'
import {
  buildEvaluationPrompt,
  EVALUATION_SCHEMA,
  validateEvaluationResponse,
} from '@/lib/prompts/code-evaluation'
import { createReviewCard } from '@/lib/data/reviews'
import { prisma } from '@/lib/prisma'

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

  return prisma.attempt.create({
    data: {
      exerciseId: data.exerciseId,
      lessonId: data.lessonId,
      userId: user?.id ?? null,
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
    evaluationRubric: Prisma.JsonValue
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

export async function evaluateAndSaveAttempt(
  params: EvaluateAndSaveAttemptParams
): Promise<{ passed: boolean; aiScore: number; aiFeedback: Prisma.InputJsonObject }> {
  const supabase = await createSupabaseServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  const exerciseRecord = await prisma.exercise.findUnique({
    where: { id: params.exerciseId },
    select: { lessonId: true },
  })

  if (!exerciseRecord) {
    throw new Error(`Exercise not found for id ${params.exerciseId}`)
  }

  try {
    const prompt = buildEvaluationPrompt(params.exercise, params.code)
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
    const aiFeedback = buildStoredFeedback(evaluation.feedback, {
      fallback: false,
      passed: evaluation.passed,
      score: evaluation.score,
      hint: evaluation.hint,
    })

    await prisma.attempt.create({
      data: {
        exerciseId: params.exerciseId,
        lessonId: exerciseRecord.lessonId,
        userId: user?.id ?? null,
        code: params.code,
        passed: evaluation.passed,
        aiScore: evaluation.score,
        aiFeedback,
      },
    })

    if (evaluation.passed && user?.id) {
      await triggerFirstLessonCompletionReviewCard(user.id, params.exerciseId)
    }

    return {
      passed: evaluation.passed,
      aiScore: evaluation.score,
      aiFeedback,
    }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown evaluation error'
    const fallbackResult = fallbackEvaluate(params.code, params.exercise.evaluationRubric)
    const aiFeedback = buildStoredFeedback(fallbackResult.feedback, {
      fallback: true,
      passed: fallbackResult.passed,
      score: fallbackResult.score,
      hint: fallbackResult.hint,
      error: errorMessage,
    })

    await prisma.attempt.create({
      data: {
        exerciseId: params.exerciseId,
        lessonId: exerciseRecord.lessonId,
        userId: user?.id ?? null,
        code: params.code,
        passed: fallbackResult.passed,
        aiScore: fallbackResult.score,
        aiFeedback,
      },
    })

    if (fallbackResult.passed && user?.id) {
      await triggerFirstLessonCompletionReviewCard(user.id, params.exerciseId)
    }

    return {
      passed: fallbackResult.passed,
      aiScore: fallbackResult.score,
      aiFeedback,
    }
  }
}
