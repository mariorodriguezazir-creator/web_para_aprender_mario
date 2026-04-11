'use client'

import { useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import type { Exercise, Lesson, Module, ReviewCard } from '@prisma/client'

import { submitReview } from '@/app/actions/reviews'
import { ReviewControls } from '@/components/reviews/ReviewControls'
import { ReviewResult } from '@/components/reviews/ReviewResult'
import type { SM2Quality } from '@/lib/utils/sm2'

type ReviewLesson = Lesson & {
  module: Module
  exercises: Exercise[]
}

type ReviewCardSummary = Pick<
  ReviewCard,
  'id' | 'repetitions' | 'interval' | 'easeFactor' | 'nextReviewAt' | 'lastReviewAt'
>

interface ReviewSessionProps {
  lesson: ReviewLesson
  exercise: Exercise
  reviewCard: ReviewCardSummary
}

const EXERCISE_TYPE_LABEL: Record<string, string> = {
  BUILD_FROM_SCRATCH: 'Construir desde cero',
  DEBUG_CODE: 'Depurar código',
  COMPLETE_PARTIAL: 'Completar código',
}

const ERROR_MESSAGES: Record<string, string> = {
  auth_required: 'Tenés que iniciar sesión para registrar este repaso.',
  card_not_found: 'No encontramos la tarjeta de repaso para esta lección.',
}

function formatInterval(days: number): string {
  return days === 1 ? '1 día' : `${days} días`
}

export function ReviewSession({ lesson, exercise, reviewCard }: ReviewSessionProps) {
  const router = useRouter()
  const [reviewed, setReviewed] = useState(false)
  const [nextReviewAt, setNextReviewAt] = useState<Date | null>(null)
  const [error, setError] = useState<string | null>(null)

  const reviewMeta = useMemo(() => {
    const nextDate = new Date(reviewCard.nextReviewAt)

    return {
      intervalLabel: formatInterval(reviewCard.interval),
      nextDateLabel: nextDate.toLocaleDateString('es-ES', {
        day: 'numeric',
        month: 'short',
      }),
      lastReviewLabel: reviewCard.lastReviewAt
        ? new Date(reviewCard.lastReviewAt).toLocaleDateString('es-ES', {
            day: 'numeric',
            month: 'short',
          })
        : 'Primer repaso',
      easeFactorLabel: reviewCard.easeFactor.toFixed(2),
    }
  }, [reviewCard.easeFactor, reviewCard.interval, reviewCard.lastReviewAt, reviewCard.nextReviewAt])

  async function handleSubmit(quality: SM2Quality) {
    setError(null)

    try {
      const response = await submitReview(lesson.id, quality)

      if (!response.success || !response.nextReviewAt) {
        setError(
          response.error
            ? (ERROR_MESSAGES[response.error] ?? 'No pudimos registrar tu repaso.')
            : 'No pudimos registrar tu repaso.'
        )
        return
      }

      setNextReviewAt(new Date(response.nextReviewAt))
      setReviewed(true)
      router.refresh()
    } catch {
      setError('Ocurrió un error inesperado al registrar tu repaso. Probá de nuevo.')
    }
  }

  return (
    <div className="space-y-6">
      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-slate-700 bg-slate-900/70 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            Repeticiones
          </p>
          <p className="mt-2 text-2xl font-bold text-slate-50">{reviewCard.repetitions}</p>
        </div>

        <div className="rounded-2xl border border-slate-700 bg-slate-900/70 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            Intervalo actual
          </p>
          <p className="mt-2 text-2xl font-bold text-slate-50">{reviewMeta.intervalLabel}</p>
        </div>

        <div className="rounded-2xl border border-slate-700 bg-slate-900/70 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            Próxima fecha previa
          </p>
          <p className="mt-2 text-2xl font-bold text-slate-50">{reviewMeta.nextDateLabel}</p>
        </div>

        <div className="rounded-2xl border border-slate-700 bg-slate-900/70 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            Ease factor
          </p>
          <p className="mt-2 text-2xl font-bold text-slate-50">{reviewMeta.easeFactorLabel}</p>
          <p className="mt-1 text-xs text-slate-400">Último repaso: {reviewMeta.lastReviewLabel}</p>
        </div>
      </section>

      <article className="rounded-2xl border border-slate-700 bg-slate-800/60 p-6 shadow-lg">
        <header className="border-b border-slate-700 pb-5">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
            <span>{lesson.module.title}</span>
            <span className="text-slate-500">•</span>
            <span>{EXERCISE_TYPE_LABEL[exercise.type] ?? exercise.type}</span>
            <span className="text-slate-500">•</span>
            <span>Ejercicio #{exercise.order}</span>
          </div>

          <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-50">{exercise.title}</h2>
          <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-300">{exercise.description}</p>
        </header>

        <div className="mt-6 space-y-4">
          <div className="rounded-2xl border border-slate-700 bg-slate-950/50 p-4">
            <p className="text-sm font-semibold text-slate-100">Código base</p>
            <pre className="mt-3 overflow-x-auto rounded-xl bg-slate-950 p-4 text-sm text-slate-300">
              <code>{exercise.starterCode}</code>
            </pre>
          </div>

          <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-950/30 p-4">
            <p className="text-sm font-semibold text-slate-100">Cómo usar este repaso</p>
            <p className="mt-2 text-sm leading-7 text-slate-400">
              Leé la consigna, tratá de resolverla mentalmente o en tu editor, y recién después marcá
              qué tan bien la recordaste.
            </p>
          </div>

          {error ? (
            <div className="rounded-2xl border border-red-500/40 bg-red-500/10 p-4 text-sm text-red-100">
              {error}
            </div>
          ) : null}

          {!reviewed ? (
            <ReviewControls onSubmit={handleSubmit} />
          ) : nextReviewAt ? (
            <ReviewResult
              nextReviewAt={nextReviewAt}
              onContinue={() => {
                router.push('/reviews')
              }}
            />
          ) : null}
        </div>
      </article>
    </div>
  )
}
