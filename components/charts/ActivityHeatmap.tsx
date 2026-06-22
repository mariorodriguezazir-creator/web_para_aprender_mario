'use client'

import type { ActivityHeatmapPoint } from '@/lib/data/analytics'

interface ActivityHeatmapProps {
  data: ActivityHeatmapPoint[]
}

const CELL_SIZE = 14
const GAP = 2
const ROWS = 7

function getColorClass(count: number): string {
  if (count === 0) return 'fill-slate-800'
  if (count === 1) return 'fill-emerald-900'
  if (count === 2) return 'fill-emerald-700'
  if (count === 3) return 'fill-emerald-500'
  return 'fill-emerald-300'
}

function formatDateLabel(date: string): string {
  const [year, month, day] = date.split('-').map(Number)
  return new Date(year, month - 1, day).toLocaleDateString('es-AR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export function ActivityHeatmap({ data }: ActivityHeatmapProps) {
  const cells = data.length > 0
    ? data
    : Array.from({ length: ROWS }, () => ({ date: '', count: 0 }))

  const columns = Math.max(1, Math.ceil(cells.length / ROWS))
  const width = columns * (CELL_SIZE + GAP) - GAP
  const height = ROWS * (CELL_SIZE + GAP) - GAP

  return (
    <svg
      role="img"
      aria-label="Activity heatmap"
      viewBox={`0 0 ${width} ${height}`}
      className="h-full w-full"
      preserveAspectRatio="xMidYMid meet"
    >
      {cells.map((point, index) => {
        const row = index % ROWS
        const column = Math.floor(index / ROWS)
        const x = column * (CELL_SIZE + GAP)
        const y = row * (CELL_SIZE + GAP)
        const label = point.date ? formatDateLabel(point.date) : 'Sin actividad'

        return (
          <rect
            key={point.date || `empty-${index}`}
            x={x}
            y={y}
            width={CELL_SIZE}
            height={CELL_SIZE}
            rx={2}
            className={`${getColorClass(point.count)} transition-opacity hover:opacity-80`}
          >
            <title>{`${label}: ${point.count} acciones`}</title>
          </rect>
        )
      })}
    </svg>
  )
}
