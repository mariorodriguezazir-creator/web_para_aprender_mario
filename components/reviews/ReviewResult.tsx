'use client'

interface ReviewResultProps {
  nextReviewAt: Date | string
  onContinue?: () => void
}

export function ReviewResult({ nextReviewAt, onContinue }: ReviewResultProps) {
  const nextDate = nextReviewAt instanceof Date ? nextReviewAt : new Date(nextReviewAt)
  const now = new Date()
  const diffMs = nextDate.getTime() - now.getTime()
  const diffDays = Math.max(0, Math.round(diffMs / (1000 * 60 * 60 * 24)))

  const message =
    diffDays === 0
      ? 'Repasar de nuevo hoy'
      : diffDays === 1
        ? 'Repasar mañana'
        : `Repasar en ${diffDays} días`

  return (
    <div className="mt-6 space-y-4 text-center">
      <div className="rounded-2xl border border-slate-700 bg-slate-950/50 p-5">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">
          Próximo repaso
        </p>
        <p className="mt-3 text-xl font-bold text-slate-50">{message}</p>
        <p className="mt-2 text-sm text-slate-400">
          {nextDate.toLocaleDateString('es-ES', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
          })}
        </p>
      </div>

      {onContinue ? (
        <button
          type="button"
          onClick={onContinue}
          className="rounded-lg bg-cyan-600 px-6 py-2 text-sm font-semibold text-white transition hover:bg-cyan-500"
        >
          Continuar
        </button>
      ) : null}
    </div>
  )
}
