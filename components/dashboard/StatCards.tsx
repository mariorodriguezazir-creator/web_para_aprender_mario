import { CheckCircle, Dumbbell, Flame, Target } from 'lucide-react'

import type { DashboardSummary } from '@/lib/data/analytics'

interface StatCardsProps {
  summary: DashboardSummary
}

const cards = [
  {
    label: 'Intentos totales',
    key: 'totalAttempts' as const,
    icon: Dumbbell,
    color: 'text-cyan-400',
    bg: 'bg-cyan-400/10',
  },
  {
    label: 'Lecciones completadas',
    key: 'lessonsCompleted' as const,
    icon: CheckCircle,
    color: 'text-emerald-400',
    bg: 'bg-emerald-400/10',
  },
  {
    label: 'Capstones aprobados',
    key: 'capstonesPassed' as const,
    icon: Target,
    color: 'text-violet-400',
    bg: 'bg-violet-400/10',
  },
  {
    label: 'Tarjetas dominadas',
    key: 'dominatedCards' as const,
    icon: Flame,
    color: 'text-amber-400',
    bg: 'bg-amber-400/10',
  },
]

export function StatCards({ summary }: StatCardsProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon
        const value = summary[card.key]

        return (
          <div
            key={card.key}
            className="rounded-xl border border-slate-800 bg-slate-950/50 p-4 transition-colors hover:border-slate-700"
          >
            <div className="flex items-center gap-3">
              <div className={`rounded-lg ${card.bg} p-2`}>
                <Icon className={`h-5 w-5 ${card.color}`} />
              </div>
              <p className="text-sm font-medium text-slate-400">{card.label}</p>
            </div>
            <p className="mt-3 text-3xl font-bold tracking-tight text-slate-100">
              {value.toLocaleString('es-AR')}
            </p>
          </div>
        )
      })}
    </div>
  )
}
