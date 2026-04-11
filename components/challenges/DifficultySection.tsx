'use client'

import { type DifficultyLevel } from '@prisma/client'

import { ChallengeCard } from '@/components/challenges/ChallengeCard'
import { type DifficultySection as DifficultySectionData } from '@/lib/types/challenges'

type DifficultySectionProps = {
  section: DifficultySectionData
  moduleSlug: string
}

const DIFFICULTY_STYLES: Record<DifficultyLevel, string> = {
  JUNIOR: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200',
  MID: 'border-amber-500/40 bg-amber-500/10 text-amber-200',
  SENIOR: 'border-rose-500/40 bg-rose-500/10 text-rose-200',
}

const PROGRESS_BAR_COLORS: Record<DifficultyLevel, string> = {
  JUNIOR: 'bg-emerald-400',
  MID: 'bg-amber-400',
  SENIOR: 'bg-rose-400',
}

export function DifficultySection({ section, moduleSlug }: DifficultySectionProps) {
  const progress = section.total === 0 ? 0 : (section.passed / section.total) * 100

  return (
    <section className="space-y-4 rounded-3xl border border-slate-700 bg-slate-900/60 p-5 shadow-lg">
      <header className="space-y-3 border-b border-slate-700 pb-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span
            className={`rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] ${DIFFICULTY_STYLES[section.difficulty]}`}
          >
            {section.difficulty}
          </span>

          <span className="text-sm font-medium text-slate-300">
            {section.passed}/{section.total} completados
          </span>
        </div>

        <div className="h-2 overflow-hidden rounded-full bg-slate-800">
          <div
            className={`h-full rounded-full transition-all ${PROGRESS_BAR_COLORS[section.difficulty]}`}
            style={{ width: `${progress}%` }}
          />
        </div>
      </header>

      {!section.isUnlocked ? (
        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-100">
          <div className="flex items-start gap-3">
            <span className="text-lg" aria-hidden="true">
              🔒
            </span>
            <p>Completá el nivel anterior para desbloquear esta sección.</p>
          </div>
        </div>
      ) : null}

      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-1 2xl:grid-cols-2">
        {section.challenges.map((challenge) => (
          <ChallengeCard
            key={challenge.id}
            challenge={challenge}
            moduleSlug={moduleSlug}
            difficulty={section.difficulty}
          />
        ))}
      </div>
    </section>
  )
}
