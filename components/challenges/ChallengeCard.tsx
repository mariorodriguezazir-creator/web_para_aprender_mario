'use client'

import Link from 'next/link'

import { type ChallengeWithStatus } from '@/lib/types/challenges'

type ChallengeCardProps = {
  challenge: ChallengeWithStatus
  moduleSlug: string
  difficulty: string
}

const STATUS_STYLES: Record<
  ChallengeWithStatus['status'],
  { className: string; icon: string; label: string }
> = {
  locked: {
    className: 'border-slate-700 bg-slate-900/50 text-slate-500',
    icon: '🔒',
    label: 'Bloqueado',
  },
  available: {
    className: 'border-cyan-500/40 bg-cyan-500/10 text-slate-100 hover:bg-cyan-500/15',
    icon: '○',
    label: 'Disponible',
  },
  in_progress: {
    className: 'border-amber-500/40 bg-amber-500/10 text-slate-100 hover:bg-amber-500/15',
    icon: '⏳',
    label: 'En progreso',
  },
  passed: {
    className: 'border-emerald-500/40 bg-emerald-500/10 text-slate-100 hover:bg-emerald-500/15',
    icon: '✅',
    label: 'Completado',
  },
}

export function ChallengeCard({ challenge, moduleSlug, difficulty }: ChallengeCardProps) {
  const statusStyle = STATUS_STYLES[challenge.status]
  const href = `/challenges/${moduleSlug}/${difficulty}/${challenge.id}`

  const content = (
    <>
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-slate-600 bg-slate-950/60 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-slate-300">
              #{challenge.order}
            </span>
            <span className="rounded-full border border-slate-600 bg-slate-950/60 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-slate-300">
              {challenge.language}
            </span>
          </div>

          <h3 className="text-base font-semibold leading-6 text-inherit">{challenge.title}</h3>
        </div>

        <span className="shrink-0 text-lg" aria-hidden="true">
          {statusStyle.icon}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-inherit/80">
        <span className="rounded-full border border-current/15 px-2.5 py-1 font-medium">
          {statusStyle.label}
        </span>

        {challenge.status === 'in_progress' && challenge.bestScore !== null ? (
          <span className="rounded-full border border-current/15 px-2.5 py-1 font-medium">
            Mejor score: {challenge.bestScore}
          </span>
        ) : null}

        {challenge.status === 'passed' && challenge.bestScore !== null ? (
          <span className="rounded-full border border-current/15 px-2.5 py-1 font-medium">
            Score: {challenge.bestScore}
          </span>
        ) : null}
      </div>
    </>
  )

  if (challenge.status === 'locked') {
    return (
      <article
        aria-disabled="true"
        className={`rounded-2xl border p-4 opacity-80 ${statusStyle.className}`}
      >
        {content}
      </article>
    )
  }

  return (
    <Link
      href={href}
      className={`block rounded-2xl border p-4 transition ${statusStyle.className}`}
    >
      {content}
    </Link>
  )
}
