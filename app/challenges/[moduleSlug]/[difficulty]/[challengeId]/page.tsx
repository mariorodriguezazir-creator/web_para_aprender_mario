import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'

import { verifyChallengeAccess } from '@/app/actions/challenges'
import { BlockedCountdown } from '@/components/block/BlockedCountdown'
import ChatWidget from '@/components/chat/ChatWidget'
import { ChallengeWorkspace } from '@/components/challenges/ChallengeWorkspace'
import { getActiveBlock } from '@/lib/data/block'
import { getChallengeWithUserStatus } from '@/lib/data/challenges'
import { prisma } from '@/lib/prisma'
import { createSupabaseServerClient } from '@/lib/supabase/server'
import type { ChatContextType } from '@/lib/types/chat'

interface ChallengeWorkspacePageProps {
  params: Promise<{
    moduleSlug: string
    difficulty: string
    challengeId: string
  }>
}

function getAccessMessage(reason?: string): { title: string; description: string } {
  switch (reason) {
    case 'level_locked':
      return {
        title: 'Challenge bloqueado',
        description: 'Completá el nivel anterior para desbloquear este challenge.',
      }
    case 'challenge_not_found':
      return {
        title: 'Challenge no encontrado',
        description: 'No pudimos encontrar el challenge que estás buscando.',
      }
    case 'challenge_blocked':
      return {
        title: 'Challenge temporalmente bloqueado',
        description:
          'Superaste el máximo de intentos fallidos. Esperá a que termine el bloqueo para volver a intentarlo.',
      }
    default:
      return {
        title: 'No pudimos abrir este challenge',
        description: 'Intentá volver al hub y seleccionar otro challenge.',
      }
  }
}

export default async function ChallengeWorkspacePage({ params }: ChallengeWorkspacePageProps) {
  const { moduleSlug, difficulty, challengeId } = await params
  const supabase = await createSupabaseServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/auth/login')
  }

  const access = await verifyChallengeAccess(challengeId)

  if (!access.allowed) {
    if (access.reason === 'challenge_not_found') {
      notFound()
    }

    if (access.reason === 'challenge_blocked') {
      // Continue to the dedicated block rendering below so the page shows the live countdown.
    } else {
      const message = getAccessMessage(access.reason)

      return (
        <section className="mx-auto flex min-h-full w-full max-w-3xl items-center justify-center">
          <article className="w-full space-y-5 rounded-2xl border border-amber-500/40 bg-slate-900/80 p-8 shadow-lg">
            <div className="space-y-2">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-300">
                Acceso restringido
              </p>
              <h1 className="text-3xl font-bold text-slate-50">{message.title}</h1>
            </div>

            <p className="text-sm leading-7 text-slate-300">{message.description}</p>

            <Link
              href={`/challenges/${moduleSlug}`}
              className="inline-flex items-center justify-center rounded-lg bg-cyan-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-cyan-500"
            >
              Volver al Challenge Hub
            </Link>
          </article>
        </section>
      )
    }
  }

  const challenge = await getChallengeWithUserStatus(challengeId, user.id)

  if (!challenge) {
    notFound()
  }

  const moduleData = await prisma.module.findUnique({
    where: { slug: moduleSlug },
    select: {
      title: true,
      slug: true,
    },
  })

  if (!moduleData) {
    notFound()
  }

  if (challenge.status === 'locked') {
    return (
      <section className="mx-auto flex min-h-full w-full max-w-3xl items-center justify-center">
        <article className="w-full space-y-5 rounded-2xl border border-amber-500/40 bg-slate-900/80 p-8 shadow-lg">
          <div className="space-y-2">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-300">
              Challenge bloqueado
            </p>
            <h1 className="text-3xl font-bold text-slate-50">
              Completá el nivel anterior para desbloquear este challenge
            </h1>
          </div>

          <Link
            href={`/challenges/${moduleSlug}`}
            className="inline-flex items-center justify-center rounded-lg bg-cyan-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-cyan-500"
          >
            Volver al Challenge Hub
          </Link>
        </article>
      </section>
    )
  }

  const block = await getActiveBlock(user.id, { challengeId: challenge.id })

  if (block) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-zinc-950">
        <BlockedCountdown unlocksAt={block.unlocksAt} entityLabel="este desafío" />
      </main>
    )
  }

  const recentFailedAttempts = await prisma.challengeAttempt.findMany({
    where: { challengeId: challenge.id, userId: user.id, passed: false },
    orderBy: { createdAt: 'desc' },
    take: 3,
  })

  const chatContext: ChatContextType = {
    type: 'challenge',
    challengeTitle: challenge.title,
    moduleTitle: moduleData.title,
    moduleSlug: moduleData.slug,
    challengeDescription: challenge.description.slice(0, 2000),
    difficulty,
    language: challenge.language || moduleData.title.toLowerCase(),
    recentAttempts: recentFailedAttempts.map((attempt) => ({
      exerciseId: challenge.id,
      passed: false,
      feedback: typeof attempt.aiFeedback === 'string' ? [attempt.aiFeedback] : [],
    })),
  }

  return (
    <>
      <ChallengeWorkspace challenge={challenge} />
      <ChatWidget context={chatContext} userId={user.id} />
    </>
  )
}
