import Link from "next/link";

import type { LessonSequenceItem } from "@/lib/data/curriculum";

type Props = {
  currentModuleSlug: string;
  currentLessonSlug: string;
  lessons: LessonSequenceItem[];
};

export function NextLessonLink({
  currentModuleSlug,
  currentLessonSlug,
  lessons,
}: Props) {
  const currentLessonIndex = lessons.findIndex(
    (lesson) =>
      lesson.moduleSlug === currentModuleSlug && lesson.lessonSlug === currentLessonSlug
  );

  if (currentLessonIndex === -1) {
    return null;
  }

  const currentLesson = lessons[currentLessonIndex];
  const nextLesson = lessons[currentLessonIndex + 1];

  if (!nextLesson) {
    return (
      <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-200">
        ¡Completaste el curso!
      </div>
    );
  }

  const label =
    nextLesson.moduleSlug === currentLesson.moduleSlug
      ? "Siguiente lección →"
      : "Siguiente módulo →";

  return (
    <div className="rounded-xl border border-slate-700 bg-slate-900/70 p-4">
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
        {label}
      </p>
      <Link
        href={`/lessons/${nextLesson.moduleSlug}/${nextLesson.lessonSlug}`}
        className="group flex items-center justify-between gap-4 rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-left transition-colors hover:border-cyan-400 hover:bg-slate-700"
      >
        <span>
          <span className="block text-sm text-slate-400">{nextLesson.moduleTitle}</span>
          <span className="block text-base font-semibold text-slate-100">
            {nextLesson.lessonTitle}
          </span>
        </span>
        <span className="text-cyan-300 transition-transform group-hover:translate-x-1">
          →
        </span>
      </Link>
    </div>
  );
}
