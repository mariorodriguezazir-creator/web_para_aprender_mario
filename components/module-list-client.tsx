'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Check, Lock, ChevronDown, BookOpen, Sparkles } from 'lucide-react'

import type { ProgressSummary } from '@/lib/data/curriculum'

interface ModuleData {
  id: string
  slug: string
  title: string
  color: string
  isLocked: boolean
  lessons: {
    id: string
    slug: string
    title: string
  }[]
}

interface ModuleListClientProps {
  modules: ModuleData[]
  progress: ProgressSummary
  capstonePassedIds: string[]
}

export function ModuleListClient({
  modules,
  progress,
  capstonePassedIds,
}: ModuleListClientProps) {
  const capstonePassedSet = new Set(capstonePassedIds)
  const pathname = usePathname()

  // Detect which module is currently active based on the path
  const activeModuleSlug = (() => {
    const match = pathname.match(/^\/lessons\/([^/]+)/)
    if (match) return match[1]
    const capstoneMatch = pathname.match(/^\/capstone\/([^/]+)/)
    if (capstoneMatch) return capstoneMatch[1]
    const challengeMatch = pathname.match(/^\/challenges\/([^/]+)/)
    if (challengeMatch) return challengeMatch[1]
    return null
  })()

  const activeLessonSlug = (() => {
    const match = pathname.match(/^\/lessons\/[^/]+\/([^/]+)/)
    return match ? match[1] : null
  })()

  // Track which modules are open — default: only the active module
  const [openModules, setOpenModules] = useState<Set<string>>(() => {
    const initial = new Set<string>()
    if (activeModuleSlug) {
      initial.add(activeModuleSlug)
    }
    return initial
  })

  // When navigating to a different module, auto-open it
  useEffect(() => {
    if (activeModuleSlug) {
      setOpenModules((prev) => {
        if (prev.has(activeModuleSlug)) return prev
        const next = new Set(prev)
        next.add(activeModuleSlug)
        return next
      })
    }
  }, [activeModuleSlug])

  function toggleModule(slug: string) {
    setOpenModules((prev) => {
      const next = new Set(prev)
      if (next.has(slug)) {
        next.delete(slug)
      } else {
        next.add(slug)
      }
      return next
    })
  }

  return (
    <nav aria-label="Módulos de aprendizaje" className="space-y-6">
      <ul className="space-y-3">
        {modules.map((module) => {
          const moduleProgress = progress.modules.find(
            (item) => item.moduleId === module.id,
          )
          const completionRatio = moduleProgress
            ? moduleProgress.totalLessons === 0
              ? 0
              : (moduleProgress.completedLessons / moduleProgress.totalLessons) * 100
            : 0
          const completedAllLessons = moduleProgress
            ? moduleProgress.totalLessons > 0 &&
              moduleProgress.completedLessons === moduleProgress.totalLessons
            : false
          const capstonePassed = capstonePassedSet.has(module.id)

          const { isLocked } = module

          const capstoneState = !completedAllLessons
            ? {
                status: 'locked',
                label: 'Bloqueado',
                className:
                  'border-slate-800 bg-slate-950/20 text-slate-500 cursor-not-allowed',
              }
            : capstonePassed
              ? {
                  status: 'completed',
                  label: 'Completado',
                  className:
                    'border-emerald-500/30 bg-emerald-500/5 text-emerald-300 hover:bg-emerald-500/10 hover:border-emerald-500/50 hover:shadow-[0_0_15px_rgba(16,185,129,0.05)]',
                }
              : {
                  status: 'available',
                  label: 'Disponible',
                  className:
                    'border-cyan-500/30 bg-cyan-500/5 text-cyan-300 hover:bg-cyan-500/10 hover:border-cyan-500/50 hover:shadow-[0_0_15px_rgba(6,182,212,0.05)]',
                }

          const challengeState = capstonePassed
            ? {
                status: 'available',
                label: 'Disponible',
                className:
                  'border-violet-500/30 bg-violet-500/5 text-violet-300 hover:bg-violet-500/10 hover:border-violet-500/50 hover:shadow-[0_0_15px_rgba(139,92,246,0.05)]',
              }
            : {
                status: 'locked',
                label: 'Bloqueado',
                className:
                  'border-slate-800 bg-slate-950/20 text-slate-500 cursor-not-allowed',
              }

          const isOpen = openModules.has(module.slug)
          const isActiveModule = module.slug === activeModuleSlug

          return (
            <li key={module.id} className="space-y-1">
              {/* Module header button */}
              <button
                type="button"
                onClick={() => !isLocked && toggleModule(module.slug)}
                aria-expanded={isLocked ? undefined : isOpen}
                disabled={isLocked}
                title={isLocked ? 'Completá el capstone del módulo anterior para desbloquear' : undefined}
                className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-sm font-semibold uppercase tracking-wide transition-all duration-300 ${
                  isLocked
                    ? 'cursor-not-allowed text-slate-600'
                    : isActiveModule
                      ? 'text-slate-150 bg-slate-900/40 border border-slate-850 hover:bg-slate-900/60'
                      : 'text-slate-400 hover:bg-slate-900/30 hover:text-slate-200 border border-transparent'
                }`}
              >
                <span
                  className="inline-block h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: isLocked ? '#475569' : module.color }}
                />
                <span className="min-w-0 flex-1 truncate">{module.title}</span>
                {isLocked ? (
                  <Lock className="h-3.5 w-3.5 shrink-0 text-slate-650" aria-label="Módulo bloqueado" />
                ) : (
                  <ChevronDown
                    className={`h-3.5 w-3.5 shrink-0 text-slate-500 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                )}
              </button>

              {/* Collapsible content — hidden when module is locked */}
              {!isLocked && isOpen && (
                <div className="overflow-hidden">
                  <ul className="space-y-0.5 pl-4 pt-1">
                    {module.lessons.map((lesson) => {
                      const lessonProgress = moduleProgress?.lessons.find(
                        (item) => item.lessonSlug === lesson.slug,
                      )
                      const isInProgress =
                        !!lessonProgress &&
                        lessonProgress.passedCount > 0 &&
                        !lessonProgress.completed
                      const isActiveLesson =
                        isActiveModule && lesson.slug === activeLessonSlug

                      return (
                        <li key={lesson.id}>
                          <Link
                            href={`/lessons/${module.slug}/${lesson.slug}`}
                            className={`flex items-center justify-between gap-3 rounded-md px-2.5 py-1.5 text-sm transition-all duration-200 ${
                              isActiveLesson
                                ? 'bg-slate-800 border border-slate-700/40 font-semibold text-white'
                                : 'text-slate-400 hover:bg-slate-900/50 hover:text-slate-200 border border-transparent'
                            }`}
                            aria-current={isActiveLesson ? 'page' : undefined}
                          >
                            <span className="min-w-0 flex-1 truncate">{lesson.title}</span>

                            {lessonProgress?.completed ? (
                              <Check className="h-4 w-4 shrink-0 text-emerald-400" aria-label="Completado" />
                            ) : isInProgress ? (
                              <span
                                aria-label="En progreso"
                                className="h-2 w-2 rounded-full bg-amber-400 shrink-0"
                              />
                            ) : null}
                          </Link>
                        </li>
                      )
                    })}

                    <li className="pt-1.5">
                      {completedAllLessons ? (
                        <Link
                          href={`/capstone/${module.slug}`}
                          className={`flex items-center justify-between gap-3 rounded-md border px-2.5 py-1.5 text-sm font-medium transition-all duration-300 hover:scale-[1.01] ${capstoneState.className}`}
                        >
                          <span className="min-w-0 flex-1 truncate">Capstone</span>
                          <span className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wider">
                            {capstoneState.status === 'completed' && <Check className="h-3.5 w-3.5 text-emerald-400" />}
                            {capstoneState.status === 'available' && <BookOpen className="h-3.5 w-3.5 text-cyan-400" />}
                            <span>{capstoneState.label}</span>
                          </span>
                        </Link>
                      ) : (
                        <span
                          aria-disabled="true"
                          className={`flex items-center justify-between gap-3 rounded-md border px-2.5 py-1.5 text-sm font-medium ${capstoneState.className}`}
                        >
                          <span className="min-w-0 flex-1 truncate">Capstone</span>
                          <span className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wider">
                            <Lock className="h-3.5 w-3.5" />
                            <span>{capstoneState.label}</span>
                          </span>
                        </span>
                      )}
                    </li>

                    <li className="pt-1">
                      {capstonePassed ? (
                        <Link
                          href={`/challenges/${module.slug}`}
                          className={`flex items-center justify-between gap-3 rounded-md border px-2.5 py-1.5 text-sm font-medium transition-all duration-300 hover:scale-[1.01] ${challengeState.className}`}
                        >
                          <span className="min-w-0 flex-1 truncate">Challenge Hub</span>
                          <span className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wider">
                            {challengeState.status === 'available' && <Sparkles className="h-3.5 w-3.5 text-violet-400 animate-pulse" />}
                            <span>{challengeState.label}</span>
                          </span>
                        </Link>
                      ) : (
                        <span
                          aria-disabled="true"
                          className={`flex items-center justify-between gap-3 rounded-md border px-2.5 py-1.5 text-sm font-medium ${challengeState.className}`}
                        >
                          <span className="min-w-0 flex-1 truncate">Challenge Hub</span>
                          <span className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wider">
                            <Lock className="h-3.5 w-3.5" />
                            <span>{challengeState.label}</span>
                          </span>
                        </span>
                      )}
                    </li>
                  </ul>

                  {/* Progress bar */}
                  <div className="mt-3 space-y-1.5 pl-4">
                    <p className="text-xs text-slate-500 font-medium">
                      {moduleProgress?.completedLessons ?? 0} /{' '}
                      {moduleProgress?.totalLessons ?? module.lessons.length} lecciones
                    </p>
                    <div className="h-1.5 overflow-hidden rounded-full bg-slate-950/60 border border-slate-800/40 p-px">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${completionRatio}%`,
                          backgroundColor: module.color,
                        }}
                      />
                    </div>
                  </div>
                </div>
              )}
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
