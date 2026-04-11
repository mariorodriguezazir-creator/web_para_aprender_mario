import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'

import { ChallengeHubHeader } from '@/components/challenges/ChallengeHubHeader'
import { DifficultySection } from '@/components/challenges/DifficultySection'
import { getCurrentUser } from '@/lib/data/auth'
import { getChallengeHubData } from '@/lib/data/challenges'

interface ChallengeHubPageProps {
  params: Promise<{
    moduleSlug: string
  }>
}

export default async function ChallengeHubPage({ params }: ChallengeHubPageProps) {
  const { moduleSlug } = await params
  const user = await getCurrentUser()

  if (!user) {
    redirect('/auth/login')
  }

  const hubData = await getChallengeHubData(moduleSlug, user.id)

  if (!hubData) {
    notFound()
  }

  const totalPassed = hubData.sections.reduce((acc, section) => acc + section.passed, 0)
  const totalChallenges = hubData.sections.reduce((acc, section) => acc + section.total, 0)
  const juniorSection = hubData.sections[0]

  if (!juniorSection?.isUnlocked) {
    return (
      <section className="mx-auto flex min-h-full w-full max-w-3xl items-center justify-center">
        <article className="w-full space-y-5 rounded-2xl border border-amber-500/40 bg-slate-900/80 p-8 shadow-lg">
          <div className="space-y-2">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-300">
              Challenge Hub bloqueado
            </p>
            <h1 className="text-3xl font-bold text-slate-50">
              Debes aprobar el Capstone de este módulo para acceder al Challenge Hub
            </h1>
          </div>

          <p className="text-sm leading-7 text-slate-300">
            Primero necesitás aprobar el proyecto integrador del módulo. Recién ahí se desbloquean
            los challenges de nivel Junior.
          </p>

          <Link
            href={`/capstone/${moduleSlug}`}
            className="inline-flex items-center justify-center rounded-lg bg-cyan-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-cyan-500"
          >
            Ir al capstone
          </Link>
        </article>
      </section>
    )
  }

  return (
    <section className="mx-auto w-full max-w-7xl space-y-6">
      <ChallengeHubHeader
        module={hubData.module}
        totalPassed={totalPassed}
        totalChallenges={totalChallenges}
      />

      <div className="grid gap-6 xl:grid-cols-3">
        {hubData.sections.map((section) => (
          <DifficultySection key={section.difficulty} section={section} moduleSlug={moduleSlug} />
        ))}
      </div>
    </section>
  )
}
