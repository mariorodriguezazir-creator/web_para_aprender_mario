'use client'

import { CAPSTONE_CRITERIA } from '@/components/capstone/criteria'

type CapstoneBriefProps = {
  title: string
  description: string
  brief: string
  language: string
  hasPassed: boolean
  attempts: number
}

export function CapstoneBrief({
  title,
  description,
  brief,
  language,
  hasPassed,
  attempts,
}: CapstoneBriefProps) {
  return (
    <section className="flex h-full min-h-[640px] flex-col rounded-2xl border border-slate-700 bg-slate-900/70 p-5 shadow-lg">
      <header className="space-y-4 border-b border-slate-700 pb-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
              Capstone final
            </p>
            <h1 className="text-2xl font-bold text-slate-50">{title}</h1>
          </div>

          <div className="flex flex-wrap gap-2">
            <span className="rounded-full border border-slate-600 bg-slate-800 px-3 py-1 text-xs font-medium text-slate-200">
              Lenguaje: {language}
            </span>
            <span className="rounded-full border border-slate-600 bg-slate-800 px-3 py-1 text-xs font-medium text-slate-200">
              Intentos: {attempts}
            </span>
            {hasPassed ? (
              <span className="rounded-full border border-emerald-500/40 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-200">
                APROBADO ✅
              </span>
            ) : null}
          </div>
        </div>

        <p className="text-sm leading-6 text-slate-300">{description}</p>
      </header>

      <div className="mt-5 flex min-h-0 flex-1 flex-col gap-5">
        <section className="min-h-0 flex-1">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-200">Brief</h2>
            <span className="text-xs text-slate-500">Scroll interno</span>
          </div>

          <div className="max-h-[360px] overflow-y-auto rounded-xl border border-slate-700 bg-slate-950/60 p-4">
            <p className="whitespace-pre-wrap text-sm leading-7 text-slate-300">{brief}</p>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-200">
            Criterios de evaluación
          </h2>

          <ul className="space-y-2">
            {CAPSTONE_CRITERIA.map((criterion) => (
              <li
                key={criterion.key}
                className="rounded-xl border border-slate-700 bg-slate-950/40 p-3"
              >
                <div className="flex items-start gap-3">
                  <span className="text-lg leading-none" aria-hidden="true">
                    {criterion.icon}
                  </span>
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-slate-100">{criterion.name}</p>
                    <p className="text-xs leading-5 text-slate-400">{criterion.description}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  )
}
