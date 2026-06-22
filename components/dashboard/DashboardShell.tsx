import type { DashboardData } from '@/lib/data/analytics'
import { ReviewForecastWidget } from './ReviewForecastWidget'
import { StatCards } from './StatCards'
import { TopicMasteryGrid } from './TopicMasteryGrid'
import { WindowSelector } from './WindowSelector'

interface DashboardShellProps {
  data: DashboardData
}

export function DashboardShell({ data }: DashboardShellProps) {
  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-100">Dashboard</h1>
          <p className="text-sm text-slate-400">Seguí tu progreso y actividad de aprendizaje</p>
        </div>
        <WindowSelector activeWindow={data.window} />
      </div>

      <StatCards summary={data.summary} />

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="rounded-xl border border-slate-800 bg-slate-950/50 p-4 lg:col-span-2">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-400">
            Tendencia de puntajes
          </h2>
          <div className="flex h-64 items-center justify-center rounded-lg border border-dashed border-slate-800 bg-slate-900/30">
            <p className="text-sm text-slate-500">Gráfico de tendencia disponible en PR #2</p>
          </div>
        </section>

        <section className="rounded-xl border border-slate-800 bg-slate-950/50 p-4">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-400">
            Dominio por tema
          </h2>
          <TopicMasteryGrid rows={data.topicMastery} />
        </section>
      </div>

      <section className="rounded-xl border border-slate-800 bg-slate-950/50 p-4">
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-400">
          Mapa de actividad
        </h2>
        <div className="flex h-40 items-center justify-center rounded-lg border border-dashed border-slate-800 bg-slate-900/30">
          <p className="text-sm text-slate-500">Mapa de calor disponible en PR #2</p>
        </div>
      </section>

      <ReviewForecastWidget forecast={data.forecast} />
    </div>
  )
}
