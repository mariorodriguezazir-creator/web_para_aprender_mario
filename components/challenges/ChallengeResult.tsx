'use client'

type ChallengeResultProps = {
  result?: { passed: boolean; score: number; feedback: unknown }
  isLoading?: boolean
  error?: string
}

type ParsedFeedback = {
  items: string[]
  hint?: string
  fallback?: boolean
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function parseFeedback(feedback: unknown): ParsedFeedback {
  if (Array.isArray(feedback)) {
    return {
      items: feedback.filter((item): item is string => typeof item === 'string'),
    }
  }

  if (typeof feedback === 'string') {
    return { items: [feedback] }
  }

  if (isRecord(feedback)) {
    const rawFeedback = feedback.feedback
    const items = Array.isArray(rawFeedback)
      ? rawFeedback.filter((item): item is string => typeof item === 'string')
      : typeof rawFeedback === 'string'
        ? [rawFeedback]
        : []

    return {
      items,
      hint: typeof feedback.hint === 'string' ? feedback.hint : undefined,
      fallback: typeof feedback.fallback === 'boolean' ? feedback.fallback : undefined,
    }
  }

  return { items: [] }
}

export function ChallengeResult({
  result,
  isLoading = false,
  error,
}: ChallengeResultProps) {
  const parsedFeedback = result ? parseFeedback(result.feedback) : { items: [] }

  return (
    <section className="flex h-full min-h-[640px] flex-col rounded-2xl border border-slate-700 bg-slate-900/70 p-5 shadow-lg">
      <header className="border-b border-slate-700 pb-5">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">Resultado</p>
        <h2 className="mt-2 text-xl font-bold text-slate-50">Evaluación del challenge</h2>
      </header>

      <div className="mt-5 min-h-0 flex-1 overflow-y-auto">
        {isLoading ? (
          <div className="space-y-4 animate-pulse">
            <div className="h-20 rounded-2xl bg-slate-800" />
            <div className="h-28 rounded-2xl bg-slate-800" />
            <div className="h-28 rounded-2xl bg-slate-800" />
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-red-500/40 bg-red-500/10 p-4 text-sm text-red-100">
            {error}
          </div>
        ) : result ? (
          <div className="space-y-4">
            <div className="rounded-2xl border border-slate-700 bg-slate-950/50 p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    result.passed
                      ? 'bg-emerald-500/20 text-emerald-200'
                      : 'bg-red-500/20 text-red-200'
                  }`}
                >
                  {result.passed ? 'PASADO ✅' : 'FALLÓ ❌'}
                </span>

                <span className="text-sm font-semibold text-slate-200">Score: {result.score}/100</span>
              </div>

              <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-800">
                <div
                  className={`h-full rounded-full transition-all ${
                    result.passed ? 'bg-emerald-400' : 'bg-amber-400'
                  }`}
                  style={{ width: `${Math.max(0, Math.min(result.score, 100))}%` }}
                />
              </div>
            </div>

            <div className="rounded-2xl border border-slate-700 bg-slate-950/50 p-4">
              <h3 className="text-sm font-semibold text-slate-100">Feedback</h3>

              {parsedFeedback.items.length > 0 ? (
                <ul className="mt-3 space-y-2">
                  {parsedFeedback.items.map((item, index) => (
                    <li key={`${item}-${index}`} className="rounded-xl bg-slate-900/70 p-3 text-sm text-slate-300">
                      {item}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-sm text-slate-400">No recibimos feedback detallado en esta evaluación.</p>
              )}

              {parsedFeedback.hint ? (
                <p className="mt-3 text-sm text-cyan-200">Tip: {parsedFeedback.hint}</p>
              ) : null}

              {parsedFeedback.fallback ? (
                <p className="mt-3 text-xs uppercase tracking-wide text-amber-300">
                  Evaluación parcial por fallback
                </p>
              ) : null}
            </div>
          </div>
        ) : (
          <div className="flex h-full min-h-[320px] items-center justify-center rounded-xl border border-dashed border-slate-700 bg-slate-950/40 p-6 text-center">
            <div className="max-w-sm space-y-2">
              <p className="text-base font-semibold text-slate-100">
                Enviá tu solución para ver el resultado
              </p>
              <p className="text-sm leading-6 text-slate-400">
                Cuando corras la evaluación, acá vas a ver el score y el feedback de la IA.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
