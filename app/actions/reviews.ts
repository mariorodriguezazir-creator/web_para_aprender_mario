'use server'

import {
  getReviewCardByLesson,
  getReviewQueue,
  updateReviewCardAfterRating,
} from '@/lib/data/reviews'
import type { ReviewCardWithLesson } from '@/lib/data/reviews'
import { evaluateCode } from '@/lib/evaluation/evaluate-code'
import { prisma } from '@/lib/prisma'
import { createSupabaseServerClient } from '@/lib/supabase/server'
import type { SM2Quality } from '@/lib/utils/sm2'

export interface SubmitReviewResult {
  success: boolean
  nextReviewAt?: Date
  error?: string
}

export async function submitReview(
  lessonId: string,
  quality: SM2Quality,
  exerciseId?: string
): Promise<SubmitReviewResult> {
  const supabase = await createSupabaseServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { success: false, error: 'auth_required' }
  }

  const card = await getReviewCardByLesson(user.id, lessonId)

  if (!card) {
    return { success: false, error: 'card_not_found' }
  }

  const result = await updateReviewCardAfterRating(card.id, exerciseId ?? null, quality)

  return { success: true, nextReviewAt: result.nextReviewAt }
}

export interface GetReviewQueueResult {
  success: boolean
  data?: ReviewCardWithLesson[]
  error?: string
}

export async function getReviewQueueAction(): Promise<GetReviewQueueResult> {
  const supabase = await createSupabaseServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { success: false, error: 'auth_required' }
  }

  const queue = await getReviewQueue(user.id)

  return { success: true, data: queue }
}

export async function evaluateForReview(
  exerciseId: string,
  code: string
): Promise<
  | { success: true; score: number; feedback: string[]; hint?: string; passed: boolean }
  | { success: false; error: string }
> {
  const supabase = await createSupabaseServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { success: false, error: 'auth_required' }
  }

  const exercise = await prisma.exercise.findUnique({
    where: { id: exerciseId },
    select: {
      title: true,
      description: true,
      evaluationRubric: true,
      previewFixtureHtml: true,
      targetSelectors: true,
    },
  })

  if (!exercise) {
    return { success: false, error: 'exercise_not_found' }
  }

  const evaluation = await evaluateCode({
    code,
    exercise,
  })

  return {
    success: true,
    score: evaluation.score,
    feedback: evaluation.feedback,
    hint: evaluation.hint,
    passed: evaluation.passed,
  }
}
