'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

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
                label: 'Capstone bloqueado 🔒',
                className:
                  'border-slate-700 bg-slate-900/70 text-slate-500 cursor-not-allowed',
              }
            : capstonePassed
              ? {
                  label: 'Capstone completado ✅',
                  className:
                    'border-emerald-500/40 bg-emerald-500/10 text-emerald-200 hover:bg-emerald-500/15',
                }
              : {
                  label: 'Capstone disponible',
                  className:
                    'border-cyan-500/40 bg-cyan-500/10 text-cyan-200 hover:bg-cyan-500/15',
                }

          const challengeState = capstonePassed
            ? {
                label: 'Challenge Hub disponible',
                className:
                  'border-violet-500/40 bg-violet-500/10 text-violet-200 hover:bg-violet-500/15',
              }
            : {
                label: 'Challenge Hub bloqueado 🔒',
                className:
                  'border-slate-700 bg-slate-900/70 text-slate-500 cursor-not-allowed',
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
                className={`flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm font-semibold uppercase tracking-wide transition-colors ${
                  isLocked
                    ? 'cursor-not-allowed text-slate-600'
                    : isActiveModule
                      ? 'text-slate-100 hover:bg-slate-700/50'
                      : 'text-slate-400 hover:bg-slate-700/50 hover:text-slate-200'
                }`}
              >
                <span
                  className="inline-block h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: isLocked ? '#374151' : module.color }}
                />
                <span className="min-w-0 flex-1 truncate">{module.title}</span>
                {isLocked ? (
                  <span className="shrink-0 text-xs text-slate-600" aria-label="Módulo bloqueado">🔒</span>
                ) : (
                  /* Chevron icon */
                  <svg
                    className={`h-3.5 w-3.5 shrink-0 text-slate-500 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                )}
              </button>

              {/* Collapsible content — hidden when module is locked */}
              {!isLocked && isOpen && (
                <div className="overflow-hidden">
                  <ul className="space-y-0.5 pl-4 pt-0.5">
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
                            className={`flex items-center justify-between gap-3 rounded-md px-2 py-1.5 text-sm transition-colors ${
                              isActiveLesson
                                ? 'bg-slate-700 font-medium text-white'
                                : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                            }`}
                            aria-current={isActiveLesson ? 'page' : undefined}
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
                      )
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

                  {/* Progress bar */}
                  <div className="mt-2 space-y-1 pl-4">
                    <p className="text-xs text-slate-500">
                      {moduleProgress?.completedLessons ?? 0} /{' '}
                      {moduleProgress?.totalLessons ?? module.lessons.length} lecciones
                    </p>
                    <div className="h-1 overflow-hidden rounded-full bg-slate-700">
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
