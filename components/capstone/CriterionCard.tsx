'use client'

type CriterionCardProps = {
  name: string
  description: string
  result?: {
    score: number
    passed: boolean
    feedback: string
  }
  isLoading?: boolean
}

const STATE_STYLES = {
  loading: 'border-slate-700 bg-slate-900/80',
  pending: 'border-slate-700 bg-slate-900/70',
  passed: 'border-emerald-500/50 bg-emerald-500/10',
  failed: 'border-red-500/50 bg-red-500/10',
} as const

export function CriterionCard({ name, description, result, isLoading = false }: CriterionCardProps) {
  if (isLoading) {
    return (
      <article className={`rounded-xl border p-4 ${STATE_STYLES.loading}`}>
        <div className="animate-pulse space-y-3">
          <div className="h-4 w-2/3 rounded bg-slate-700" />
          <div className="h-3 w-full rounded bg-slate-800" />
          <div className="h-3 w-5/6 rounded bg-slate-800" />
          <div className="h-14 rounded-lg bg-slate-800" />
        </div>
      </article>
    )
  }

  const stateClassName = result
    ? result.passed
      ? STATE_STYLES.passed
      : STATE_STYLES.failed
    : STATE_STYLES.pending

  return (
    <article className={`rounded-xl border p-4 ${stateClassName}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <h3 className="text-sm font-semibold text-slate-100">{name}</h3>
          <p className="text-xs leading-5 text-slate-400">{description}</p>
        </div>

        {result ? (
          <span
            className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${
              result.passed
                ? 'bg-emerald-500/20 text-emerald-200'
                : 'bg-red-500/20 text-red-200'
            }`}
          >
            {result.passed ? '✅' : '❌'} {result.score}/100
          </span>
        ) : (
          <span className="shrink-0 rounded-full bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-400">
            Pendiente
          </span>
        )}
      </div>

      <div className="mt-4 rounded-lg border border-white/5 bg-slate-950/40 p-3">
        {result ? (
          <p className="text-sm leading-6 text-slate-200">{result.feedback}</p>
        ) : (
          <p className="text-sm leading-6 text-slate-500">
            Este criterio todavía no tiene feedback. Enviá tu solución para ver la evaluación.
          </p>
        )}
      </div>
    </article>
  )
}
