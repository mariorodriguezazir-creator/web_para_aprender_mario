'use client'

import Link from 'next/link'

type ChallengeHubHeaderProps = {
  module: { title: string; color: string; slug: string }
  totalPassed: number
  totalChallenges: number
}

export function ChallengeHubHeader({
  module,
  totalPassed,
  totalChallenges,
}: ChallengeHubHeaderProps) {
  const progress = totalChallenges === 0 ? 0 : (totalPassed / totalChallenges) * 100

  return (
    <header className="space-y-4 rounded-3xl border border-slate-700 bg-slate-900/70 p-6 shadow-lg">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-3">
          <Link
            href={`/?module=${module.slug}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-cyan-300 transition hover:text-cyan-200"
          >
            ← Volver al módulo
          </Link>

          <div className="flex items-center gap-3">
            <span
              className="inline-block h-3 w-3 rounded-full"
              style={{ backgroundColor: module.color }}
            />
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-50">
              Challenge Hub — {module.title}
            </h1>
          </div>
        </div>

        <span className="rounded-full border border-slate-600 bg-slate-950/60 px-4 py-2 text-sm font-semibold text-slate-200">
          {totalPassed}/{totalChallenges} completados
        </span>
      </div>

      <div className="space-y-2">
        <div className="h-3 overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full rounded-full bg-cyan-400 transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-sm text-slate-400">{Math.round(progress)}% del challenge hub completado.</p>
      </div>
    </header>
  )
}
