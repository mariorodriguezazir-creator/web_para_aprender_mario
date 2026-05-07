'use client'

import { useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import type { Exercise, Lesson, Module, ReviewCard } from '@prisma/client'

import { evaluateForReview, submitReview } from '@/app/actions/reviews'
import { MonacoEditorWrapper } from '@/components/editor/monaco-editor-wrapper'
import { HtmlPreview } from '@/components/preview/html-preview'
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

function getLanguage(moduleSlug: string): string {
  if (moduleSlug.startsWith('html')) return 'html'
  if (moduleSlug.startsWith('css')) return 'css'
  if (moduleSlug.startsWith('js') || moduleSlug.startsWith('javascript')) return 'javascript'
  return 'plaintext'
}

const EXERCISE_TYPE_LABEL: Record<string, string> = {
  BUILD_FROM_SCRATCH: 'Construir desde cero',
  DEBUG_CODE: 'Depurar código',
  COMPLETE_PARTIAL: 'Completar código',
}

const ERROR_MESSAGES: Record<string, string> = {
  auth_required: 'Tenés que iniciar sesión para registrar este repaso.',
  card_not_found: 'No encontramos la tarjeta de repaso para esta lección.',
  exercise_not_found: 'No encontramos el ejercicio para evaluarlo con IA.',
  review_evaluation_failed: 'No pudimos evaluar tu código con IA. Probá de nuevo en un rato.',
}

const BUILD_FROM_SCRATCH_PLACEHOLDER = '// Escribí tu solución acá\n'

type EvaluationState = 'idle' | 'evaluating' | 'evaluated'

interface ReviewEvaluationResult {
  score: number
  feedback: string[]
  hint?: string
  passed: boolean
}

function formatInterval(days: number): string {
  return days === 1 ? '1 día' : `${days} días`
}

export function ReviewSession({ lesson, exercise, reviewCard }: ReviewSessionProps) {
  const router = useRouter()
  const initialCode =
    exercise.starterCode.trim() !== ''
      ? exercise.starterCode
      : exercise.type === 'BUILD_FROM_SCRATCH'
        ? BUILD_FROM_SCRATCH_PLACEHOLDER
        : ''
  const [reviewed, setReviewed] = useState(false)
  const [nextReviewAt, setNextReviewAt] = useState<Date | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [code, setCode] = useState(initialCode)
  const [evaluationState, setEvaluationState] = useState<EvaluationState>('idle')
  const [evaluationError, setEvaluationError] = useState<string | null>(null)
  const [aiResult, setAiResult] = useState<ReviewEvaluationResult | null>(null)

  const moduleSlug = lesson.module.slug
  const language = getLanguage(moduleSlug)
  const isHtmlOrCss = language === 'html' || language === 'css'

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

  const scoreBadgeClassName =
    aiResult === null
      ? ''
      : aiResult.score >= 70
        ? 'bg-green-100 text-green-800'
        : aiResult.score >= 50
          ? 'bg-yellow-100 text-yellow-800'
          : 'bg-red-100 text-red-800'

  async function handleEvaluate() {
    setEvaluationError(null)
    setEvaluationState('evaluating')

    try {
      const codeToEvaluate = code === BUILD_FROM_SCRATCH_PLACEHOLDER ? '' : code
      const response = await evaluateForReview(exercise.id, codeToEvaluate)

      if (!response.success) {
        setAiResult(null)
        setEvaluationState('idle')
        setEvaluationError(
          ERROR_MESSAGES[response.error] ?? 'No pudimos evaluar tu código con IA. Probá de nuevo.'
        )
        return
      }

      setAiResult({
        score: response.score,
        feedback: response.feedback,
        hint: response.hint,
        passed: response.passed,
      })
      setEvaluationState('evaluated')
    } catch {
      setAiResult(null)
      setEvaluationState('idle')
      setEvaluationError('Ocurrió un error inesperado al evaluar con IA. Probá de nuevo.')
    }
  }

  async function handleSubmit(quality: SM2Quality) {
    setError(null)

    try {
      const response = await submitReview(lesson.id, quality, exercise.id)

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
            <p className="mb-3 text-sm font-semibold text-slate-100">Tu solución</p>
            <MonacoEditorWrapper
              value={code}
              language={language}
              onChange={setCode}
              height="280px"
            />
          </div>

          {isHtmlOrCss ? (
            <HtmlPreview
              code={code}
              moduleSlug={moduleSlug}
              previewFixtureHtml={exercise.previewFixtureHtml ?? undefined}
              targetSelectors={exercise.targetSelectors}
            />
          ) : null}

          <div className="space-y-4">
            <button
              type="button"
              onClick={() => {
                void handleEvaluate()
              }}
              disabled={evaluationState === 'evaluating'}
              className="inline-flex items-center gap-3 rounded-xl bg-purple-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-purple-500 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {evaluationState === 'evaluating' ? (
                <>
                  <span className="h-3 w-3 animate-pulse rounded-full bg-purple-200" />
                  <span>Evaluando...</span>
                </>
              ) : (
                'Verificar con IA'
              )}
            </button>

            {evaluationState === 'evaluated' && aiResult ? (
              <section className="rounded-lg border border-slate-700 bg-slate-950/50 p-4">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                  <h4 className="text-sm font-semibold text-slate-100">Feedback de la evaluación</h4>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${scoreBadgeClassName}`}
                  >
                    Puntaje: {aiResult.score}/100
                  </span>
                </div>

                <ul className="list-disc space-y-2 pl-5 text-sm text-slate-300">
                  {aiResult.feedback.map((item) => (
                    <li key={`${aiResult.score}-${item}`}>{item}</li>
                  ))}
                </ul>

                {aiResult.hint ? (
                  <p className="mt-3 text-sm italic text-slate-400">Pista: {aiResult.hint}</p>
                ) : null}
              </section>
            ) : null}

            {evaluationError ? (
              <div className="rounded-2xl border border-red-500/40 bg-red-500/10 p-4 text-sm text-red-100">
                {evaluationError}
              </div>
            ) : null}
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
