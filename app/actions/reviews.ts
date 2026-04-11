'use server'

import {
  getReviewCardByLesson,
  getReviewQueue,
  updateReviewCard,
} from '@/lib/data/reviews'
import type { ReviewCardWithLesson } from '@/lib/data/reviews'
import { createSupabaseServerClient } from '@/lib/supabase/server'
import { calculateSM2 } from '@/lib/utils/sm2'
import type { SM2Quality } from '@/lib/utils/sm2'

export interface SubmitReviewResult {
  success: boolean
  nextReviewAt?: Date
  error?: string
}

export async function submitReview(
  lessonId: string,
  quality: SM2Quality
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

  const sm2Result = calculateSM2(
    {
      repetitions: card.repetitions,
      interval: card.interval,
      easeFactor: card.easeFactor,
    },
    quality
  )

  await updateReviewCard(card.id, sm2Result)

  return { success: true, nextReviewAt: sm2Result.nextReviewAt }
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
