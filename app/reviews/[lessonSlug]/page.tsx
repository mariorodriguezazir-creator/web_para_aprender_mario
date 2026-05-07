import { notFound, redirect } from 'next/navigation'

import { ReviewSession } from '@/components/reviews/ReviewSession'
import { getReviewCardByLesson, selectReviewExercise } from '@/lib/data/reviews'
import { prisma } from '@/lib/prisma'
import { createSupabaseServerClient } from '@/lib/supabase/server'

interface ReviewSessionPageProps {
  params: Promise<{
    lessonSlug: string
  }>
}

export default async function ReviewSessionPage({ params }: ReviewSessionPageProps) {
  const { lessonSlug } = await params
  const supabase = await createSupabaseServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/auth/login')
  }

  const lesson = await prisma.lesson.findUnique({
    where: { slug: lessonSlug },
    include: {
      module: true,
      exercises: {
        orderBy: { order: 'asc' },
      },
    },
  })

  if (!lesson || lesson.exercises.length === 0) {
    notFound()
  }

  const reviewCard = await getReviewCardByLesson(user.id, lesson.id)

  if (!reviewCard) {
    redirect('/reviews')
  }

  const exercisesWithCode = lesson.exercises.filter((e) => e.starterCode.trim() !== '')
  const exercisePool = exercisesWithCode.length > 0 ? exercisesWithCode : lesson.exercises
  const exercise = selectReviewExercise(exercisePool, reviewCard)

  return (
    <section className="mx-auto w-full max-w-5xl space-y-6">
      <article className="rounded-2xl border border-slate-700 bg-slate-800/60 p-6 shadow-lg">
        <header className="border-b border-slate-700 pb-5">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">
            Sesión de repaso
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-50">{lesson.title}</h1>
          <p className="mt-2 text-sm text-slate-400">{lesson.module.title}</p>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300">
            Elegimos un ejercicio de esta lección priorizando variedad después de repasos buenos.
            Cuando termines, calificá qué tan bien lo recordaste para recalcular la próxima fecha.
          </p>
        </header>

        <div className="mt-6">
          <ReviewSession lesson={lesson} exercise={exercise} reviewCard={reviewCard} />
        </div>
      </article>
    </section>
  )
}
