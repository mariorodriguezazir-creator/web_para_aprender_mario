'use client'

import { CriterionCard } from '@/components/capstone/CriterionCard'
import { CAPSTONE_CRITERIA } from '@/components/capstone/criteria'
import { type CapstoneEvaluationResult } from '@/lib/types/capstone'

type CapstoneFeedbackProps = {
  result?: CapstoneEvaluationResult
  isLoading?: boolean
  error?: string
}

const PROGRESS_WIDTH_CLASS: Record<number, string> = {
  0: 'w-0',
  1: 'w-[12.5%]',
  2: 'w-[25%]',
  3: 'w-[37.5%]',
  4: 'w-[50%]',
  5: 'w-[62.5%]',
  6: 'w-[75%]',
  7: 'w-[87.5%]',
  8: 'w-full',
}

export function CapstoneFeedback({ result, isLoading = false, error }: CapstoneFeedbackProps) {
  const progressClassName = PROGRESS_WIDTH_CLASS[result?.totalScore ?? 0]

  return (
    <section className="flex h-full min-h-[640px] flex-col rounded-2xl border border-slate-700 bg-slate-900/70 p-5 shadow-lg">
      <header className="border-b border-slate-700 pb-5">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
          Feedback
        </p>
        <h2 className="mt-2 text-xl font-bold text-slate-50">Evaluación del capstone</h2>
      </header>

      <div className="mt-5 min-h-0 flex-1 overflow-y-auto">
        {isLoading ? (
          <div className="space-y-4">
            <div className="rounded-xl border border-purple-500/30 bg-purple-500/10 p-4 text-sm text-purple-100">
              <div className="flex items-center gap-3">
                <span className="h-3 w-3 animate-pulse rounded-full bg-purple-300" />
                <span>Analizando tu solución con IA...</span>
              </div>
            </div>

            <div className="grid gap-4 xl:grid-cols-2">
              {CAPSTONE_CRITERIA.map((criterion) => (
                <CriterionCard
                  key={criterion.key}
                  name={criterion.name}
                  description={criterion.description}
                  isLoading
                />
              ))}
            </div>
          </div>
        ) : error ? (
          <div className="rounded-xl border border-red-500/40 bg-red-500/10 p-4">
            <h3 className="text-sm font-semibold text-red-200">No pudimos evaluar tu entrega</h3>
            <p className="mt-2 text-sm leading-6 text-red-100/90">{error}</p>
          </div>
        ) : result ? (
          <div className="space-y-5">
            <div className="rounded-xl border border-slate-700 bg-slate-950/50 p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-slate-100">
                    {result.totalScore}/8 criterios aprobados
                  </p>
                  <p className="mt-1 text-sm text-slate-400">
                    Necesitás 7 de 8 criterios para aprobar el capstone.
                  </p>
                </div>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    result.passed
                      ? 'bg-emerald-500/20 text-emerald-200'
                      : 'bg-red-500/20 text-red-200'
                  }`}
                >
                  {result.passed ? 'PASSED' : 'FAILED'}
                </span>
              </div>

              <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-800">
                <div
                  className={`h-full rounded-full transition-all ${progressClassName} ${
                    result.passed ? 'bg-emerald-400' : 'bg-amber-400'
                  }`}
                />
              </div>
            </div>

            <div className="rounded-xl border border-slate-700 bg-slate-950/50 p-4">
              <h3 className="text-sm font-semibold text-slate-100">Feedback general</h3>
              <p className="mt-2 text-sm leading-6 text-slate-300">{result.overallFeedback}</p>
            </div>

            <div className="grid gap-4 xl:grid-cols-2">
              {CAPSTONE_CRITERIA.map((criterion) => (
                <CriterionCard
                  key={criterion.key}
                  name={criterion.name}
                  description={criterion.description}
                  result={result[criterion.key]}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="flex h-full min-h-[320px] items-center justify-center rounded-xl border border-dashed border-slate-700 bg-slate-950/40 p-6 text-center">
            <div className="max-w-sm space-y-2">
              <p className="text-base font-semibold text-slate-100">Enviá tu código para evaluarlo</p>
              <p className="text-sm leading-6 text-slate-400">
                Cuando corras la evaluación, acá vas a ver el resultado global y el feedback por criterio.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
