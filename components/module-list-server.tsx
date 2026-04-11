import Link from "next/link";

import { getCapstonePassedSet } from "@/lib/data/capstone";
import { getModules, getProgress } from "@/lib/data/curriculum";

interface ModuleListServerProps {
  userId?: string;
}

export async function ModuleListServer({ userId }: ModuleListServerProps) {
  const modules = await getModules();
  const moduleIds = modules.map((module) => module.id);
  const [progress, capstonePassedSet] = await Promise.all([
    getProgress(modules, userId),
    userId ? getCapstonePassedSet(moduleIds, userId) : Promise.resolve(new Set<string>()),
  ]);

  return (
    <nav aria-label="Módulos de aprendizaje" className="space-y-6">
      <ul className="space-y-5">
        {modules.map((module) => {
          const moduleProgress = progress.modules.find(
            (item) => item.moduleId === module.id
          );
          const completionRatio = moduleProgress
            ? moduleProgress.totalLessons === 0
              ? 0
              : (moduleProgress.completedLessons / moduleProgress.totalLessons) * 100
            : 0;
          const completedAllLessons = moduleProgress
            ? moduleProgress.totalLessons > 0 &&
              moduleProgress.completedLessons === moduleProgress.totalLessons
            : false;
          const capstonePassed = capstonePassedSet.has(module.id);
          const capstoneState = !completedAllLessons
            ? {
                label: "Capstone bloqueado 🔒",
                className:
                  "border-slate-700 bg-slate-900/70 text-slate-500 cursor-not-allowed",
              }
            : capstonePassed
              ? {
                  label: "Capstone completado ✅",
                  className:
                    "border-emerald-500/40 bg-emerald-500/10 text-emerald-200 hover:bg-emerald-500/15",
                }
              : {
                  label: "Capstone disponible",
                  className:
                    "border-cyan-500/40 bg-cyan-500/10 text-cyan-200 hover:bg-cyan-500/15",
                 };
          const challengeState = capstonePassed
            ? {
                label: "Challenge Hub disponible",
                className:
                  "border-violet-500/40 bg-violet-500/10 text-violet-200 hover:bg-violet-500/15",
              }
            : {
                label: "Challenge Hub bloqueado 🔒",
                className:
                  "border-slate-700 bg-slate-900/70 text-slate-500 cursor-not-allowed",
              };

          return (
            <li key={module.id} className="space-y-2">
              <details open>
                <summary className="cursor-pointer list-none text-sm font-semibold uppercase tracking-wide text-slate-300">
                  <span
                    className="mr-2 inline-block h-2.5 w-2.5 rounded-full align-middle"
                    style={{ backgroundColor: module.color }}
                  />
                  {module.title}
                </summary>

                <ul className="mt-2 space-y-1.5 pl-4">
                  {module.lessons.map((lesson) => {
                    const lessonProgress = moduleProgress?.lessons.find(
                      (item) => item.lessonId === lesson.id
                    );
                    const isInProgress =
                      !!lessonProgress &&
                      lessonProgress.passedCount > 0 &&
                      !lessonProgress.completed;

                    return (
                      <li key={lesson.id}>
                        <Link
                          href={`/lessons/${module.slug}/${lesson.slug}`}
                          className="flex items-center justify-between gap-3 rounded-md px-2 py-1.5 text-sm text-slate-300 transition-colors hover:bg-slate-700 hover:text-white"
                        >
                          <span className="min-w-0 flex-1 truncate">{lesson.title}</span>

                          {lessonProgress?.completed ? (
                            <span
                              aria-label="Completado"
                              className="shrink-0 text-base font-bold text-emerald-400"
                            >
                              ✓
                            </span>
                          ) : isInProgress ? (
                            <span
                              aria-label="En progreso"
                              className="shrink-0 text-sm leading-none text-amber-400"
                            >
                              ●
                            </span>
                          ) : null}
                        </Link>
                      </li>
                    );
                  })}

                  <li>
                    {completedAllLessons ? (
                      <Link
                        href={`/capstone/${module.slug}`}
                        className={`flex items-center justify-between gap-3 rounded-md border px-2 py-2 text-sm font-medium transition-colors ${capstoneState.className}`}
                      >
                        <span className="min-w-0 flex-1 truncate">Capstone</span>
                        <span className="shrink-0 text-xs">{capstoneState.label}</span>
                      </Link>
                    ) : (
                      <span
                        aria-disabled="true"
                        className={`flex items-center justify-between gap-3 rounded-md border px-2 py-2 text-sm font-medium ${capstoneState.className}`}
                      >
                        <span className="min-w-0 flex-1 truncate">Capstone</span>
                        <span className="shrink-0 text-xs">{capstoneState.label}</span>
                      </span>
                    )}
                  </li>

                  <li>
                    {capstonePassed ? (
                      <Link
                        href={`/challenges/${module.slug}`}
                        className={`flex items-center justify-between gap-3 rounded-md border px-2 py-2 text-sm font-medium transition-colors ${challengeState.className}`}
                      >
                        <span className="min-w-0 flex-1 truncate">Challenge Hub</span>
                        <span className="shrink-0 text-xs">{challengeState.label}</span>
                      </Link>
                    ) : (
                      <span
                        aria-disabled="true"
                        className={`flex items-center justify-between gap-3 rounded-md border px-2 py-2 text-sm font-medium ${challengeState.className}`}
                      >
                        <span className="min-w-0 flex-1 truncate">Challenge Hub</span>
                        <span className="shrink-0 text-xs">{challengeState.label}</span>
                      </span>
                    )}
                  </li>
                </ul>

                <div className="mt-3 space-y-1.5 pl-4">
                  <p className="text-xs text-slate-400">
                    {moduleProgress?.completedLessons ?? 0} / {moduleProgress?.totalLessons ?? module.lessons.length} lecciones
                  </p>
                  <div className="h-1.5 overflow-hidden rounded-full bg-gray-700">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${completionRatio}%`,
                        backgroundColor: module.color,
                      }}
                    />
                  </div>
                </div>
              </details>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
