import { notFound, redirect } from 'next/navigation'

import { BlockedCountdown } from '@/components/block/BlockedCountdown'
import { CapstoneWorkspace } from '@/components/capstone/CapstoneWorkspace'
import ChatWidget from '@/components/chat/ChatWidget'
import { getCurrentUser } from '@/lib/data/auth'
import { getActiveBlock } from '@/lib/data/block'
import {
  getCapstoneByModuleSlug,
  hasCompletedAllLessons,
} from '@/lib/data/capstone'
import { getProgress } from '@/lib/data/curriculum'
import { prisma } from '@/lib/prisma'
import type { ChatContextType } from '@/lib/types/chat'

interface CapstonePageProps {
  params: Promise<{
    moduleSlug: string
  }>
}

export default async function CapstonePage({ params }: CapstonePageProps) {
  const { moduleSlug } = await params
  const user = await getCurrentUser()

  if (!user) {
    redirect('/auth/login')
  }

  const capstoneStatus = await getCapstoneByModuleSlug(moduleSlug, user.id)

  if (!capstoneStatus.capstone) {
    notFound()
  }

  const capstone = capstoneStatus.capstone
  const moduleData = capstone.module
  const progress = await getProgress([moduleData], user.id)
  const completedAllLessons = await hasCompletedAllLessons(moduleSlug, user.id, {
    module: moduleData,
    progress,
  })

  if (!completedAllLessons) {
    return (
      <section className="mx-auto flex min-h-full w-full max-w-3xl items-center justify-center">
        <article className="w-full space-y-5 rounded-2xl border border-amber-500/40 bg-slate-900/80 p-8 shadow-lg">
          <div className="space-y-2">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-300">
              Capstone bloqueado
            </p>
            <h1 className="text-3xl font-bold text-slate-50">Todavía no podés rendir este capstone</h1>
          </div>

          <p className="text-sm leading-7 text-slate-300">
            Antes de acceder al proyecto final, necesitás completar todas las lecciones del módulo.
            Cuando termines el recorrido, el capstone se va a desbloquear automáticamente.
          </p>

          <p className="text-sm text-slate-400">
            Volvé al inicio o usá la navegación lateral para seguir con las lecciones pendientes del módulo.
          </p>
        </article>
      </section>
    )
  }

  const block = await getActiveBlock(user.id, { capstoneId: capstone.id })

  if (block) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-zinc-950">
        <BlockedCountdown unlocksAt={block.unlocksAt} entityLabel="este capstone" />
      </main>
    )
  }

  const recentFailedAttempts = await prisma.capstoneAttempt.findMany({
    where: { capstoneId: capstone.id, userId: user.id, passed: false },
    orderBy: { createdAt: 'desc' },
    take: 3,
  })

  const chatContext: ChatContextType = {
    type: 'capstone',
    capstoneTitle: capstone.title,
    moduleTitle: moduleData.title,
    moduleSlug: moduleData.slug,
    capstoneBrief: capstone.brief.slice(0, 2000),
    language: capstone.language || moduleData.title.toLowerCase(),
    recentAttempts: recentFailedAttempts.map((attempt) => ({
      exerciseId: capstone.id,
      passed: false,
      feedback: typeof attempt.aiFeedback === 'string' ? [attempt.aiFeedback] : [],
    })),
  }

  return (
    <>
        <CapstoneWorkspace
          capstone={{
          id: capstone.id,
          title: capstone.title,
          description: capstone.description,
          brief: capstone.brief,
          initialCode: capstone.initialCode,
          language: capstone.language,
        }}
        initialStatus={{
          hasPassed: capstoneStatus.hasPassed,
          bestAttempt: capstoneStatus.bestAttempt,
          attempts: capstoneStatus.attempts,
        }}
      />

      <ChatWidget context={chatContext} userId={user.id} />
    </>
  )
}
