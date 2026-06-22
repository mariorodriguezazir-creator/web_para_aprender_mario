import { CalendarClock } from 'lucide-react'

import type { ReviewStats } from '@/lib/data/reviews'

interface ReviewForecastWidgetProps {
  forecast: ReviewStats
}

export function ReviewForecastWidget({ forecast }: ReviewForecastWidgetProps) {
  return (
    <section className="rounded-xl border border-slate-800 bg-slate-950/50 p-4">
      <div className="mb-4 flex items-center gap-2">
        <CalendarClock className="h-4 w-4 text-cyan-400" />
        <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
          Pronóstico de repasos
        </h2>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border border-slate-800 bg-slate-900/40 p-4">
          <p className="text-sm text-slate-400">Para hoy</p>
          <p className="mt-1 text-2xl font-bold text-slate-100">{forecast.dueToday}</p>
        </div>

        <div className="rounded-lg border border-slate-800 bg-slate-900/40 p-4">
          <p className="text-sm text-slate-400">Próximos 7 días</p>
          <p className="mt-1 text-2xl font-bold text-slate-100">{forecast.upcoming7Days}</p>
        </div>

        <div className="rounded-lg border border-slate-800 bg-slate-900/40 p-4">
          <p className="text-sm text-slate-400">Total de tarjetas</p>
          <p className="mt-1 text-2xl font-bold text-slate-100">{forecast.totalCards}</p>
        </div>
      </div>
    </section>
  )
}
