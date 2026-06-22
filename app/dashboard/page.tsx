import { redirect } from 'next/navigation'

import { DashboardShell } from '@/components/dashboard/DashboardShell'
import { getCurrentUser } from '@/lib/data/auth'
import { getDashboardData, parseWindow, type DashboardWindow } from '@/lib/data/analytics'

interface DashboardPageProps {
  searchParams: Promise<{ window?: string }>
}

export default async function DashboardPage({ searchParams }: DashboardPageProps) {
  const user = await getCurrentUser()

  if (!user) {
    redirect('/auth/login?redirectTo=/dashboard')
  }

  const params = await searchParams
  const window: DashboardWindow = parseWindow(params.window)
  const data = await getDashboardData(user.id, window)

  return <DashboardShell data={data} />
}
