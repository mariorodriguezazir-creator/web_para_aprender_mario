import Link from 'next/link'
import { redirect } from 'next/navigation'

import { getReviewQueue, type ReviewCardWithLesson } from '@/lib/data/reviews'
import { createSupabaseServerClient } from '@/lib/supabase/server'

function formatReviewDate(date: Date) {
  return new Intl.DateTimeFormat('es-AR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date)
}

function formatLastReview(date: Date | null) {
  if (!date) {
    return 'Todavía no registraste repasos'
  }

  return formatReviewDate(date)
}

function groupQueueByModule(queue: ReviewCardWithLesson[]) {
  const groups = new Map<
    string,
    {
      module: ReviewCardWithLesson['lesson']['module']
      cards: ReviewCardWithLesson[]
    }
  >()

  for (const card of queue) {
    const moduleId = card.lesson.module.id
    const currentGroup = groups.get(moduleId)

    if (currentGroup) {
      currentGroup.cards.push(card)
      continue
    }

    groups.set(moduleId, {
      module: card.lesson.module,
      cards: [card],
    })
  }

  return Array.from(groups.values())
}

export default async function ReviewsPage() {
  const supabase = await createSupabaseServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/auth/login?redirectTo=/reviews')
  }

  const queue = await getReviewQueue(user.id)
  const moduleGroups = groupQueueByModule(queue)

  return (
    <section className="mx-auto flex min-h-full w-full max-w-5xl items-start justify-center">
      <div className="w-full space-y-6 rounded-2xl border border-slate-700 bg-slate-800/60 p-8 shadow-lg">
        <header className="space-y-4 border-b border-slate-700 pb-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div className="space-y-2">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">
                Repaso espaciado
              </p>
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-50 md:text-4xl">
                Repasar
              </h1>
              <p className="max-w-2xl text-sm leading-6 text-slate-400">
                {queue.length === 0
                  ? 'No tenés tarjetas vencidas en este momento.'
                  : `Tenés ${queue.length} ${queue.length === 1 ? 'lección lista' : 'lecciones listas'} para repasar hoy.`}
              </p>
            </div>

            <div className="inline-flex w-fit flex-col rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-4 py-3">
              <span className="text-2xl font-bold text-cyan-200">{queue.length}</span>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
                pendientes hoy
              </span>
            </div>
          </div>
        </header>

        {queue.length === 0 ? (
          <section className="rounded-2xl border border-slate-700 bg-slate-900/70 p-8 text-center shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">
              Excelente
            </p>
            <h2 className="mt-2 text-2xl font-bold text-slate-50">
              ¡Todo al día! Sin repasos pendientes
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-400">
              Cuando se venzan nuevas tarjetas de repaso, las vas a ver acá. Mientras tanto,
              podés seguir avanzando con tus lecciones.
            </p>
            <Link
              href="/"
              className="mt-6 inline-flex items-center justify-center rounded-lg border border-slate-600 px-4 py-2 text-sm font-semibold text-slate-100 transition-colors hover:bg-slate-700"
            >
              Volver al inicio
            </Link>
          </section>
        ) : (
          <div className="space-y-6">
            {moduleGroups.map(({ module, cards }) => (
              <section
                key={module.id}
                className="space-y-4 rounded-2xl border border-slate-700 bg-slate-900/70 p-6 shadow-sm"
              >
                <header className="flex items-center gap-3 border-b border-slate-700 pb-4">
                  <span
                    className="inline-block h-3 w-3 rounded-full"
                    style={{ backgroundColor: module.color }}
                  />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                      Módulo
                    </p>
                    <h2 className="text-xl font-semibold text-slate-100">{module.title}</h2>
                  </div>
                </header>

                <div className="space-y-4">
                  {cards.map((card) => (
                    <article
                      key={card.id}
                      className="flex flex-col gap-4 rounded-xl border border-slate-700 bg-slate-800/80 p-5 md:flex-row md:items-center md:justify-between"
                    >
                      <div className="min-w-0 flex-1 space-y-4">
                        <div className="space-y-1">
                          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
                            {card.lesson.module.title}
                          </p>
                          <h3 className="text-lg font-semibold text-slate-50">
                            {card.lesson.title}
                          </h3>
                        </div>

                        <div className="grid gap-3 text-sm text-slate-300 md:grid-cols-2">
                          <div className="rounded-xl border border-slate-700 bg-slate-900/70 px-3 py-2">
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                              Último repaso
                            </p>
                            <p className="mt-1 font-medium text-slate-200">
                              {formatLastReview(card.lastReviewAt)}
                            </p>
                          </div>

                          <div className="rounded-xl border border-slate-700 bg-slate-900/70 px-3 py-2">
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                              Próximo repaso
                            </p>
                            <p className="mt-1 font-medium text-cyan-200">
                              {formatReviewDate(card.nextReviewAt)}
                            </p>
                          </div>
                        </div>
                      </div>

                      <Link
                        href={`/reviews/${card.lesson.slug}`}
                        className="inline-flex items-center justify-center rounded-lg border border-cyan-500/40 bg-cyan-500/10 px-4 py-2 text-sm font-semibold text-cyan-200 transition-colors hover:bg-cyan-500/15"
                      >
                        Repasar
                      </Link>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
