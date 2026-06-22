'use client'

import dynamic from 'next/dynamic'

import type { ActivityHeatmapPoint } from '@/lib/data/analytics'

const ActivityHeatmap = dynamic(
  () => import('./ActivityHeatmap').then((mod) => mod.ActivityHeatmap),
  { ssr: false }
)

interface ActivityHeatmapDynamicProps {
  data: ActivityHeatmapPoint[]
}

export function ActivityHeatmapDynamic({ data }: ActivityHeatmapDynamicProps) {
  return <ActivityHeatmap data={data} />
}
