import Link from "next/link";
import { Lock, CheckCircle, BookOpen, Sparkles, Clock, ArrowRight } from "lucide-react";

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
      <div className="w-full space-y-8 rounded-2xl border border-slate-800/80 bg-slate-900/40 backdrop-blur-md p-8 shadow-2xl shadow-slate-950/20">
        <div className="space-y-4 border-b border-slate-800 pb-6">
          <div className="space-y-2">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
              DevLearn Platform
            </p>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-50 md:text-4xl">
              Tu progreso
            </h1>
          </div>

          <div className="space-y-3">
            <p className="text-lg font-medium text-slate-200 md:text-xl">
              {progress.totalCompleted} de {progress.totalLessons} lecciones completadas
            </p>
            <div className="h-3.5 overflow-hidden rounded-full bg-slate-950/60 border border-slate-800/60 p-0.5">
              <div
                className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-emerald-400 transition-all duration-1000 ease-out"
                style={{ width: `${overallPercentage}%` }}
              />
            </div>
            <p className="text-sm text-slate-400 font-medium">
              {Math.round(overallPercentage)}% del recorrido terminado.
            </p>
          </div>
        </div>

        {reviewStats ? (
          <section className="rounded-xl border border-slate-800/80 bg-slate-950/45 p-6 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/60 shadow-md relative overflow-hidden group">
            {/* Ambient background glow */}
            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-cyan-500/5 blur-3xl group-hover:bg-cyan-500/10 transition-all duration-500" />
            
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between relative z-10">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-cyan-400" />
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
                    Repasos
                  </p>
                </div>
                <h2 className="text-xl font-bold text-slate-100">Tu próxima ronda de práctica</h2>
                <p className="text-sm text-slate-400">
                  {reviewStats.dueToday > 0
                    ? `Tenés ${reviewStats.dueToday} ${reviewStats.dueToday === 1 ? "lección lista" : "lecciones listas"} para repasar hoy.`
                    : "No tenés repasos pendientes hoy."}
                </p>
              </div>

              {reviewStats.dueToday > 0 ? (
                <Link
                  href="/reviews"
                  className="inline-flex items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-sm font-semibold text-cyan-200 transition-all duration-300 hover:bg-cyan-500/20 hover:border-cyan-500/50 hover:scale-[1.02] shadow-[0_0_15px_rgba(6,182,212,0.05)] hover:shadow-[0_0_15px_rgba(6,182,212,0.15)] group/btn"
                >
                  Ver repasos
                  <ArrowRight className="w-4 h-4 ml-1.5 transition-transform duration-300 group-hover/btn:translate-x-1" />
                </Link>
              ) : null}
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2 relative z-10">
              <div className="rounded-xl border border-slate-800/60 bg-slate-900/40 px-4 py-3 hover:border-slate-700/40 hover:bg-slate-900/60 transition-all duration-300">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Vencidos hoy
                </p>
                <p className="mt-2 text-3xl font-extrabold text-slate-50">{reviewStats.dueToday}</p>
              </div>

              <div className="rounded-xl border border-slate-800/60 bg-slate-900/40 px-4 py-3 hover:border-slate-700/40 hover:bg-slate-900/60 transition-all duration-300">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Próximos 7 días
                </p>
                <p className="mt-2 text-3xl font-extrabold text-slate-50">{reviewStats.upcoming7Days}</p>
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
                  status: "locked",
                  label: "Bloqueado",
                  className:
                    "border-slate-800/80 bg-slate-950/20 text-slate-500 cursor-not-allowed",
                }
              : capstonePassed
                ? {
                    status: "completed",
                    label: "Completado",
                    className:
                      "border-emerald-500/30 bg-emerald-500/5 text-emerald-300 hover:bg-emerald-500/10 hover:border-emerald-500/50 hover:shadow-[0_0_15px_rgba(16,185,129,0.05)]",
                  }
                : {
                    status: "available",
                    label: "Disponible",
                    className:
                      "border-cyan-500/30 bg-cyan-500/5 text-cyan-300 hover:bg-cyan-500/10 hover:border-cyan-500/50 hover:shadow-[0_0_15px_rgba(6,182,212,0.05)]",
                  };
            const challengeState = capstonePassed
              ? {
                  status: "available",
                  label: "Disponible",
                  className:
                    "border-violet-500/30 bg-violet-500/5 text-violet-300 hover:bg-violet-500/10 hover:border-violet-500/50 hover:shadow-[0_0_15px_rgba(139,92,246,0.05)]",
                }
              : {
                  status: "locked",
                  label: "Bloqueado",
                  className:
                    "border-slate-800/80 bg-slate-950/20 text-slate-500 cursor-not-allowed",
                };

            return (
              <article
                key={module.id}
                className="rounded-xl border border-slate-800/80 bg-slate-950/40 p-6 backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:border-slate-700/60 hover:shadow-xl hover:shadow-slate-950/35 relative overflow-hidden group"
              >
                {/* Ambient hover light */}
                <div
                  className="absolute -right-8 -top-8 h-24 w-24 rounded-full blur-2xl opacity-10 group-hover:opacity-20 transition-opacity duration-500"
                  style={{ backgroundColor: module.color }}
                />

                <div className="mb-4 flex items-center gap-3 relative z-10">
                  <span
                    className="inline-block h-3 w-3 rounded-full shadow-sm shadow-slate-950/50"
                    style={{ backgroundColor: module.color }}
                  />
                  <h2 className="text-lg font-bold text-slate-100 group-hover:text-white transition-colors">
                    {module.title}
                  </h2>
                </div>

                <div className="space-y-2 relative z-10">
                  <p className="text-sm font-medium text-slate-400">
                    {moduleProgress?.completedLessons ?? 0}/{moduleProgress?.totalLessons ?? module.lessons.length} lecciones
                  </p>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-950/50 border border-slate-800/40 p-0.5">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${modulePercentage}%`,
                        backgroundColor: module.color,
                      }}
                    />
                  </div>
                </div>

                <div className="mt-6 space-y-3 relative z-10">
                  {completedAllLessons ? (
                    <Link
                      href={`/capstone/${module.slug}`}
                      className={`inline-flex w-full items-center justify-center rounded-lg border px-4 py-2 text-sm font-semibold transition-all duration-300 ${capstoneState.className}`}
                    >
                      {capstoneState.status === "locked" && <Lock className="w-3.5 h-3.5 mr-2" />}
                      {capstoneState.status === "completed" && <CheckCircle className="w-3.5 h-3.5 mr-2 text-emerald-400" />}
                      {capstoneState.status === "available" && <BookOpen className="w-3.5 h-3.5 mr-2 text-cyan-400" />}
                      Capstone · {capstoneState.label}
                    </Link>
                  ) : (
                    <span
                      aria-disabled="true"
                      className={`inline-flex w-full items-center justify-center rounded-lg border px-4 py-2 text-sm font-semibold ${capstoneState.className}`}
                    >
                      <Lock className="w-3.5 h-3.5 mr-2" />
                      Capstone · {capstoneState.label}
                    </span>
                  )}

                  {capstonePassed ? (
                    <Link
                      href={`/challenges/${module.slug}`}
                      className={`inline-flex w-full items-center justify-center rounded-lg border px-4 py-2 text-sm font-semibold transition-all duration-300 ${challengeState.className}`}
                    >
                      {challengeState.status === "locked" && <Lock className="w-3.5 h-3.5 mr-2" />}
                      {challengeState.status === "available" && <Sparkles className="w-3.5 h-3.5 mr-2 text-violet-400 animate-pulse" />}
                      Challenge Hub · {challengeState.label}
                    </Link>
                  ) : (
                    <span
                      aria-disabled="true"
                      className={`inline-flex w-full items-center justify-center rounded-lg border px-4 py-2 text-sm font-semibold ${challengeState.className}`}
                    >
                      <Lock className="w-3.5 h-3.5 mr-2" />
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
