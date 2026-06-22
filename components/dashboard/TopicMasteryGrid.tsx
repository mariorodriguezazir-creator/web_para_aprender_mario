import type { TopicMasteryRow } from '@/lib/data/analytics'

interface TopicMasteryGridProps {
  rows: TopicMasteryRow[]
}

function formatPercent(value: number): string {
  return `${Math.round(value * 100)}%`
}

export function TopicMasteryGrid({ rows }: TopicMasteryGridProps) {
  return (
    <div className="space-y-4">
      {rows.map((row) => {
        const hasAttempts = row.attempts > 0

        return (
          <div key={row.moduleId} className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-slate-200">{row.moduleTitle}</span>
              <span className={hasAttempts ? 'text-slate-300' : 'text-slate-500'}>
                {hasAttempts ? formatPercent(row.passRate) : 'Sin intentos'}
              </span>
            </div>

            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-900">
              <div
                className="h-full rounded-full transition-all"
                style={{
                  width: hasAttempts ? formatPercent(row.passRate) : '0%',
                  backgroundColor: hasAttempts ? row.moduleColor : undefined,
                }}
              />
            </div>

            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>{row.attempts} intento{row.attempts !== 1 ? 's' : ''}</span>
              <span>{hasAttempts ? `Promedio: ${row.avgScore}/100` : '—'}</span>
            </div>
          </div>
        )
      })}
    </div>
  )
}
