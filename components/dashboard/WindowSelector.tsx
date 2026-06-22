import Link from 'next/link'

import type { DashboardWindow } from '@/lib/data/analytics'

interface WindowSelectorProps {
  activeWindow: DashboardWindow
}

const windows: { value: DashboardWindow; label: string }[] = [
  { value: '7d', label: '7 días' },
  { value: '30d', label: '30 días' },
  { value: 'all', label: 'Todo' },
]

export function WindowSelector({ activeWindow }: WindowSelectorProps) {
  return (
    <div className="inline-flex rounded-lg border border-slate-800 bg-slate-950/50 p-1">
      {windows.map((window) => {
        const isActive = window.value === activeWindow

        return (
          <Link
            key={window.value}
            href={`/dashboard?window=${window.value}`}
            className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
              isActive
                ? 'bg-slate-800 text-slate-100'
                : 'text-slate-400 hover:text-slate-200'
            }`}
            aria-current={isActive ? 'page' : undefined}
          >
            {window.label}
          </Link>
        )
      })}
    </div>
  )
}
