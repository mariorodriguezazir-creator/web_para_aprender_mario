'use client'

import {
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Scatter,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

import type { ScoreTrendPoint } from '@/lib/data/analytics'

interface ScoreTrendChartProps {
  data: ScoreTrendPoint[]
}

interface CapstonePoint {
  date: string
  score: number
}

function formatDateLabel(date: string): string {
  const [year, month, day] = date.split('-').map(Number)
  return new Date(year, month - 1, day).toLocaleDateString('es-AR', {
    day: 'numeric',
    month: 'short',
  })
}

export function ScoreTrendChart({ data }: ScoreTrendChartProps) {
  const hasData = data.some(
    (point) => point.avgAttemptScore !== null || point.capstoneScores.length > 0
  )

  if (!hasData) {
    return (
      <div className="flex h-full items-center justify-center rounded-lg border border-dashed border-slate-800 bg-slate-900/30">
        <p className="text-sm text-slate-500">Sin intentos todavía</p>
      </div>
    )
  }

  const capstonePoints: CapstonePoint[] = data.flatMap((point) =>
    point.capstoneScores.map((score) => ({ date: point.date, score }))
  )

  return (
    <ResponsiveContainer width="100%" height="100%">
      <ComposedChart data={data} margin={{ top: 8, right: 16, bottom: 8, left: -16 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
        <XAxis
          dataKey="date"
          tick={{ fill: '#94a3b8', fontSize: 12 }}
          tickFormatter={formatDateLabel}
          tickLine={false}
          axisLine={{ stroke: '#334155' }}
        />
        <YAxis
          domain={[0, 100]}
          tick={{ fill: '#94a3b8', fontSize: 12 }}
          tickLine={false}
          axisLine={{ stroke: '#334155' }}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: '#0f172a',
            border: '1px solid #1e293b',
            borderRadius: '0.5rem',
          }}
          labelFormatter={(label) => formatDateLabel(label as string)}
          itemStyle={{ color: '#e2e8f0' }}
        />
        <Line
          type="monotone"
          dataKey="avgAttemptScore"
          stroke="#22d3ee"
          strokeWidth={2}
          dot={false}
          connectNulls
          name="Promedio diario"
        />
        <Scatter
          data={capstonePoints}
          dataKey="score"
          fill="#a78bfa"
          stroke="#a78bfa"
          r={4}
          name="Capstone"
        />
      </ComposedChart>
    </ResponsiveContainer>
  )
}
