import Link from 'next/link'

import { getReviewStats } from '@/lib/data/reviews'

interface ReviewBadgeProps {
  userId: string
}

export async function ReviewBadge({ userId }: ReviewBadgeProps) {
  const count = (await getReviewStats(userId)).dueToday

  if (count === 0) {
    return null
  }

  return (
    <Link
      href="/reviews"
      className="flex items-center justify-between gap-3 rounded-md border border-cyan-500/40 bg-cyan-500/10 px-3 py-2 text-sm font-medium text-cyan-100 transition-colors hover:bg-cyan-500/15 hover:text-white"
    >
      <span>Repasar</span>
      <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-cyan-400 px-2 text-xs font-bold text-slate-950">
        {count}
      </span>
    </Link>
  )
}
