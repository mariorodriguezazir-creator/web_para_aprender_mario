import Link from "next/link";

import { getCurrentUser } from "@/lib/data/auth";
import { getCapstonePassedSet } from "@/lib/data/capstone";
import { getModules, getProgress } from "@/lib/data/curriculum";
import { getReviewStats } from "@/lib/data/reviews";

export default async function Home() {
  const [user, modules] = await Promise.all([getCurrentUser(), getModules()]);
  const moduleIds = modules.map((module) => module.id);
  const [progress, reviewStats, capstonePassedSet] = await Promise.all([
    getProgress(modules, user?.id),
    user ? getReviewStats(user.id) : Promise.resolve(null),
    user ? getCapstonePassedSet(moduleIds, user.id) : Promise.resolve(new Set<string>()),
  ]);
  const overallPercentage =
    progress.totalLessons === 0
      ? 0
      : (progress.totalCompleted / progress.totalLessons) * 100;

  return (
    <section className="mx-auto flex min-h-full w-full max-w-5xl items-start justify-center">
      <div className="w-full space-y-6 rounded-2xl border border-slate-700 bg-slate-800/60 p-8 shadow-lg">
        <div className="space-y-4 border-b border-slate-700 pb-6">
          <div className="space-y-2">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">
              DevLearn Platform
            </p>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-50 md:text-4xl">
              Tu progreso
            </h1>
          </div>

          <div className="space-y-2">
            <p className="text-lg font-medium text-slate-100 md:text-xl">
              {progress.totalCompleted} de {progress.totalLessons} lecciones completadas
            </p>
            <div className="h-3 overflow-hidden rounded-full bg-slate-700">
              <div
                className="h-full rounded-full bg-cyan-400 transition-all"
                style={{ width: `${overallPercentage}%` }}
              />
            </div>
            <p className="text-sm text-slate-400">
              {Math.round(overallPercentage)}% del recorrido terminado.
            </p>
          </div>
        </div>

        {reviewStats ? (
          <section className="rounded-xl border border-slate-700 bg-slate-900/70 p-5 shadow-sm">
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div className="space-y-2">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">
                  Repasos
                </p>
                <h2 className="text-xl font-semibold text-slate-100">Tu próxima ronda de práctica</h2>
                <p className="text-sm text-slate-400">
                  {reviewStats.dueToday > 0
                    ? `Tenés ${reviewStats.dueToday} ${reviewStats.dueToday === 1 ? "lección lista" : "lecciones listas"} para repasar hoy.`
                    : "No tenés repasos pendientes hoy."}
                </p>
              </div>

              {reviewStats.dueToday > 0 ? (
                <Link
                  href="/reviews"
                  className="inline-flex items-center justify-center rounded-lg border border-cyan-500/40 bg-cyan-500/10 px-4 py-2 text-sm font-semibold text-cyan-200 transition-colors hover:bg-cyan-500/15"
                >
                  Ver repasos
                </Link>
              ) : null}
            </div>

            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <div className="rounded-xl border border-slate-700 bg-slate-800/80 px-4 py-3">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Vencidos hoy
                </p>
                <p className="mt-2 text-2xl font-bold text-slate-50">{reviewStats.dueToday}</p>
              </div>

              <div className="rounded-xl border border-slate-700 bg-slate-800/80 px-4 py-3">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Próximos 7 días
                </p>
                <p className="mt-2 text-2xl font-bold text-slate-50">{reviewStats.upcoming7Days}</p>
              </div>
            </div>
          </section>
        ) : null}

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {modules.map((module) => {
            const moduleProgress = progress.modules.find(
              (item) => item.moduleId === module.id
            );
            const modulePercentage = moduleProgress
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
                  label: "Bloqueado 🔒",
                  className:
                    "border-slate-700 bg-slate-800 text-slate-500 cursor-not-allowed",
                }
              : capstonePassed
                ? {
                    label: "Completado ✅",
                    className:
                      "border-emerald-500/40 bg-emerald-500/10 text-emerald-200 hover:bg-emerald-500/15",
                  }
                : {
                    label: "Disponible",
                    className:
                     "border-cyan-500/40 bg-cyan-500/10 text-cyan-200 hover:bg-cyan-500/15",
                   };
            const challengeState = capstonePassed
              ? {
                  label: "Disponible",
                  className:
                    "border-violet-500/40 bg-violet-500/10 text-violet-200 hover:bg-violet-500/15",
                }
              : {
                  label: "Bloqueado 🔒",
                  className:
                    "border-slate-700 bg-slate-800 text-slate-500 cursor-not-allowed",
                };

            return (
              <article
                key={module.id}
                className="rounded-xl border border-slate-700 bg-slate-900/70 p-5 shadow-sm"
              >
                <div className="mb-4 flex items-center gap-3">
                  <span
                    className="inline-block h-3 w-3 rounded-full"
                    style={{ backgroundColor: module.color }}
                  />
                  <h2 className="text-lg font-semibold text-slate-100">{module.title}</h2>
                </div>

                <div className="space-y-2">
                  <p className="text-sm text-slate-300">
                    {moduleProgress?.completedLessons ?? 0}/{moduleProgress?.totalLessons ?? module.lessons.length} lecciones
                  </p>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-700">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${modulePercentage}%`,
                        backgroundColor: module.color,
                      }}
                      />
                  </div>
                </div>

                <div className="mt-4 space-y-3">
                  {completedAllLessons ? (
                    <Link
                      href={`/capstone/${module.slug}`}
                      className={`inline-flex w-full items-center justify-center rounded-lg border px-4 py-2 text-sm font-semibold transition-colors ${capstoneState.className}`}
                    >
                      Capstone · {capstoneState.label}
                    </Link>
                  ) : (
                    <span
                      aria-disabled="true"
                      className={`inline-flex w-full items-center justify-center rounded-lg border px-4 py-2 text-sm font-semibold ${capstoneState.className}`}
                    >
                      Capstone · {capstoneState.label}
                    </span>
                  )}

                  {capstonePassed ? (
                    <Link
                      href={`/challenges/${module.slug}`}
                      className={`inline-flex w-full items-center justify-center rounded-lg border px-4 py-2 text-sm font-semibold transition-colors ${challengeState.className}`}
                    >
                      Challenge Hub · {challengeState.label}
                    </Link>
                  ) : (
                    <span
                      aria-disabled="true"
                      className={`inline-flex w-full items-center justify-center rounded-lg border px-4 py-2 text-sm font-semibold ${challengeState.className}`}
                    >
                      Challenge Hub · {challengeState.label}
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
