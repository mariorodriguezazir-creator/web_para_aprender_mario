import { notFound } from "next/navigation";

import ChatWidget from "@/components/chat/ChatWidget";
import { NextLessonLink } from "@/components/lesson/next-lesson-link";
import {
  getLessonSequence,
  getLessonBySlug,
} from "@/lib/data/curriculum";
import { getCurrentUser } from "@/lib/data/auth";
import { prisma } from "@/lib/prisma";
import type { AttemptSummary, ChatContextType, ExerciseSummary } from "@/lib/types/chat";
import { ExerciseList } from "@/components/exercise/exercise-list";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function toStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.filter((item): item is string => typeof item === "string");
}

function inferExerciseLanguage(moduleSlug: string): string {
  if (moduleSlug.startsWith("html")) {
    return "html";
  }

  if (moduleSlug.startsWith("css")) {
    return "css";
  }

  if (moduleSlug.startsWith("typescript")) {
    return "typescript";
  }

  if (moduleSlug.startsWith("react")) {
    return "jsx";
  }

  if (moduleSlug.startsWith("nextjs") || moduleSlug.startsWith("auth") || moduleSlug.startsWith("nodejs")) {
    return "javascript";
  }

  if (moduleSlug.startsWith("databases")) {
    return "sql";
  }

  if (moduleSlug.startsWith("terminal") || moduleSlug.startsWith("git")) {
    return "bash";
  }

  if (moduleSlug.startsWith("js")) {
    return "javascript";
  }

  return "text";
}

interface LessonPageProps {
  params: Promise<{
    moduleSlug: string;
    lessonSlug: string;
  }>;
}

export default async function LessonPage({ params }: LessonPageProps) {
  const { moduleSlug, lessonSlug } = await params;
  const [lesson, user] = await Promise.all([
    getLessonBySlug(moduleSlug, lessonSlug),
    getCurrentUser(),
  ]);

  if (!lesson) {
    notFound();
  }

  const exerciseLanguage = inferExerciseLanguage(lesson.module.slug);
  const [lessonSequence, attempts] = await Promise.all([
    getLessonSequence(),
    user
      ? prisma.attempt.findMany({
          where: {
            userId: user.id,
            lessonId: lesson.id,
            passed: false,
          },
          orderBy: {
            createdAt: "desc",
          },
          take: 3,
          select: {
            exerciseId: true,
            passed: true,
            aiFeedback: true,
          },
        })
      : Promise.resolve([]),
  ]);
  const exercises = lesson.exercises;
  const exerciseSummaries: ExerciseSummary[] = exercises.map((exercise) => ({
    id: exercise.id,
    description: exercise.description,
    language: exerciseLanguage,
  }));

  const recentAttempts: AttemptSummary[] = attempts.map((attempt) => {
        const feedbackRecord = isRecord(attempt.aiFeedback) ? attempt.aiFeedback : null;
        const hint = feedbackRecord?.hint;

        return {
          exerciseId: attempt.exerciseId,
          passed: attempt.passed,
          feedback: toStringArray(feedbackRecord?.feedback),
          ...(typeof hint === "string" ? { hint } : {}),
        };
      });

  const chatContext: ChatContextType = {
    type: "lesson",
    lessonTitle: lesson.title,
    lessonSlug: lesson.slug,
    moduleTitle: lesson.module.title,
    lessonTheory: lesson.theory.slice(0, 1500),
    exercises: exerciseSummaries,
    recentAttempts,
  };

  return (
    <>
      <article className="mx-auto w-full max-w-4xl space-y-8 rounded-2xl border border-slate-700 bg-slate-800/60 p-6 shadow-lg">
        <header className="space-y-2 border-b border-slate-700 pb-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-cyan-300">
            {lesson.module.title}
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-slate-50 md:text-3xl">
            {lesson.title}
          </h1>
        </header>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-slate-100">Teoría</h2>
          <div
            className="prose prose-invert max-w-none rounded-xl bg-slate-900/70 p-4"
            dangerouslySetInnerHTML={{ __html: lesson.theory }}
          />
        </section>

        <section className="space-y-6">
          <h2 className="text-lg font-semibold text-slate-100">Ejercicios</h2>
          <ExerciseList
            exercises={exercises}
            moduleSlug={moduleSlug}
            lessonId={lesson.id}
          />
        </section>

        <NextLessonLink
          currentModuleSlug={moduleSlug}
          currentLessonSlug={lessonSlug}
          lessons={lessonSequence}
        />
      </article>

      {user ? <ChatWidget context={chatContext} userId={user.id} /> : null}
    </>
  );
}
