'use client'

import { type DifficultyLevel } from '@prisma/client'

type ChallengeProblemProps = {
  title: string
  description: string
  difficulty: 'JUNIOR' | 'MID' | 'SENIOR'
  language: string
  bestScore: number | null
  attempts: number
  hasPassed: boolean
}

const DIFFICULTY_STYLES: Record<DifficultyLevel, string> = {
  JUNIOR: 'border-emerald-500/40 bg-emerald-500/15 text-emerald-200',
  MID: 'border-amber-500/40 bg-amber-500/15 text-amber-200',
  SENIOR: 'border-rose-500/40 bg-rose-500/15 text-rose-200',
}

export function ChallengeProblem({
  title,
  description,
  difficulty,
  language,
  bestScore,
  attempts,
  hasPassed,
}: ChallengeProblemProps) {
  return (
    <section className="flex h-full min-h-[640px] flex-col rounded-2xl border border-slate-700 bg-slate-900/70 p-5 shadow-lg">
      <header className="space-y-4 border-b border-slate-700 pb-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
              Challenge técnico
            </p>
            <h1 className="text-2xl font-bold text-slate-50">{title}</h1>
          </div>

          <div className="flex flex-wrap gap-2">
            <span
              className={`rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wide ${DIFFICULTY_STYLES[difficulty]}`}
            >
              {difficulty}
            </span>
            <span className="rounded-full border border-slate-600 bg-slate-800 px-3 py-1 text-xs font-medium text-slate-200">
              Lenguaje: {language}
            </span>
            <span className="rounded-full border border-slate-600 bg-slate-800 px-3 py-1 text-xs font-medium text-slate-200">
              Intentos: {attempts}
            </span>
          </div>
        </div>

        {hasPassed ? (
          <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm text-emerald-100">
            ✅ Completado{bestScore !== null ? ` · Mejor score: ${bestScore}` : ''}
          </div>
        ) : null}
      </header>

      <div className="mt-5 min-h-0 flex-1 overflow-y-auto rounded-xl border border-slate-700 bg-slate-950/50 p-4">
        <p className="whitespace-pre-wrap text-sm leading-7 text-slate-300">{description}</p>
      </div>
    </section>
  )
}
