import Link from 'next/link'
import { LayoutDashboard } from 'lucide-react'

export function DashboardNavLink() {
  return (
    <Link
      href="/dashboard"
      className="flex items-center gap-3 rounded-md border border-slate-800 bg-slate-900/40 px-3 py-2 text-sm font-medium text-slate-200 transition-colors hover:bg-slate-800/60 hover:text-white"
    >
      <LayoutDashboard className="h-4 w-4 shrink-0 text-slate-400" />
      <span>Dashboard</span>
    </Link>
  )
}
