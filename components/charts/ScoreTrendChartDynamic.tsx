'use client'

import dynamic from 'next/dynamic'

import type { ScoreTrendPoint } from '@/lib/data/analytics'

function Skeleton() {
  return (
    <div className="flex h-full animate-pulse items-center justify-center rounded-lg bg-slate-900/30">
      <div className="h-32 w-full max-w-md rounded-md bg-slate-800" />
    </div>
  )
}

const ScoreTrendChart = dynamic(
  () => import('./ScoreTrendChart').then((mod) => mod.ScoreTrendChart),
  {
    ssr: false,
    loading: () => <Skeleton />,
  }
)

interface ScoreTrendChartDynamicProps {
  data: ScoreTrendPoint[]
}

export function ScoreTrendChartDynamic({ data }: ScoreTrendChartDynamicProps) {
  return <ScoreTrendChart data={data} />
}
