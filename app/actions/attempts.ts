'use server'

import { Prisma } from '@prisma/client'

import { createSupabaseServerClient } from '@/lib/supabase/server'
import { createReviewCard } from '@/lib/data/reviews'
import { evaluateCode } from '@/lib/evaluation/evaluate-code'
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
