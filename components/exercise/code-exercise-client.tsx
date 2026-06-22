'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

import { evaluateAndSaveAttempt, explainConcept, saveAttempt } from '@/app/actions/attempts'
import { MonacoEditorWrapper } from '@/components/editor/monaco-editor-wrapper'
import { HtmlPreview } from '@/components/preview/html-preview'
import { JsConsole, type ConsoleEntry } from '@/components/preview/js-console'

type ExerciseState = 'idle' | 'running' | 'evaluating' | 'passed' | 'failed'
type ExplanationState = 'idle' | 'loading' | 'loaded' | 'error'

interface AiResult {
  score: number
  feedback: string[]
  hint?: string
  passed: boolean
  fallback?: boolean
}

function getLanguage(moduleSlug: string): string {
  if (moduleSlug.startsWith('html')) return 'html'
  if (moduleSlug.startsWith('css')) return 'css'
  if (moduleSlug.startsWith('js') || moduleSlug.startsWith('javascript')) return 'javascript'
  return 'plaintext'
}

const EXERCISE_TYPE_LABEL: Record<string, string> = {
  BUILD_FROM_SCRATCH: 'Construir desde cero',
  DEBUG_CODE: 'Depurar código',
  COMPLETE_PARTIAL: 'Completar código',
}

const STATE_STYLES: Record<ExerciseState, string> = {
  idle: 'border-slate-700',
  running: 'border-yellow-500',
  evaluating: 'border-purple-500',
  passed: 'border-emerald-500',
  failed: 'border-red-500',
}

const STATE_BADGE: Record<
  ExerciseState,
  { label: string; className: string } | null
> = {
  idle: null,
  running: {
    label: 'Ejecutando...',
    className: 'bg-yellow-500/20 text-yellow-300',
  },
  evaluating: {
    label: 'Analizando con IA...',
    className: 'bg-purple-500/20 text-purple-200',
  },
  passed: {
    label: '✓ Correcto',
    className: 'bg-emerald-500/20 text-emerald-300',
  },
  failed: {
    label: '✗ Incorrecto — intentá de nuevo',
    className: 'bg-red-500/20 text-red-300',
  },
}

const STATE_MESSAGE: Record<ExerciseState, string> = {
  idle: 'Editá el código y corré la verificación cuando estés listo.',
  running: 'Estamos ejecutando tu solución y validando el resultado.',
  evaluating: 'Analizando tu código con IA...',
  passed: '¡Buenísimo! La solución cumple con la validación actual.',
  failed: 'Todavía no pasa la validación. Revisá la consigna e intentá otra vez.',
}

function formatHtmlScaffold(html?: string | null): string {
  const trimmedHtml = html?.trim()

  if (!trimmedHtml) return ''

  let depth = 0

  return trimmedHtml
    .replace(/></g, '>\n<')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      if (line.startsWith('</')) {
        depth = Math.max(depth - 1, 0)
      }

      const formattedLine = `${'  '.repeat(depth)}${line}`
      const openingTag = line.match(/^<([a-z0-9-]+)(?=\s|>)/i)?.[1]
      const isClosingTag = line.startsWith('</')
      const isSelfClosingTag = line.endsWith('/>')
      const closesOnSameLine = openingTag
        ? new RegExp(`</${openingTag}>`, 'i').test(line)
        : false

      if (openingTag && !isClosingTag && !isSelfClosingTag && !closesOnSameLine) {
        depth += 1
      }

      return formattedLine
    })
    .join('\n')
}

interface WorkerMessage {
  type?: string
  data?: unknown
}

export interface CodeExerciseClientProps {
  exercise: {
    id: string
    lessonId: string
    type: string
    order: number
    title: string
    description: string
    starterCode: string
    evaluationRubric: string
    previewFixtureHtml?: string | null
    targetSelectors?: string[]
  }
  moduleSlug: string
  lessonId: string
}

function isConsoleEntryType(value: string): value is ConsoleEntry['type'] {
  return value === 'log' || value === 'error' || value === 'warn'
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function parseAiResult(value: unknown): AiResult | null {
  if (!isRecord(value)) {
    return null
  }

  const score = value.score
  const feedback = value.feedback
  const hint = value.hint
  const passed = value.passed
  const fallback = value.fallback

  if (typeof score !== 'number' || !Array.isArray(feedback) || typeof passed !== 'boolean') {
    return null
  }

  const normalizedFeedback = feedback.filter(
    (item): item is string => typeof item === 'string' && item.trim().length > 0
  )

  if (normalizedFeedback.length === 0) {
    return null
  }

  return {
    score,
    feedback: normalizedFeedback,
    passed,
    ...(typeof hint === 'string' && hint.trim().length > 0 ? { hint } : {}),
    ...(typeof fallback === 'boolean' ? { fallback } : {}),
  }
}

function buildHeuristicFallbackResult(passed: boolean): AiResult {
  return {
    score: passed ? 70 : 40,
    feedback: passed
      ? ['La validación local encontró señales suficientes para aprobar la solución.']
      : ['La validación local no encontró suficientes señales para aprobar la solución.'],
    hint: passed ? undefined : 'Revisá la consigna y asegurate de cumplir los requisitos clave.',
    passed,
    fallback: true,
  }
}

export function CodeExerciseClient({
  exercise,
  moduleSlug,
  lessonId,
}: CodeExerciseClientProps) {
  const [code, setCode] = useState(exercise.starterCode)
  const [exerciseState, setExerciseState] = useState<ExerciseState>('idle')
  const [aiResult, setAiResult] = useState<{
    score: number
    feedback: string[]
    hint?: string
    passed: boolean
    fallback?: boolean
  } | null>(null)
  const [attemptId, setAttemptId] = useState<string | null>(null)
  const [explanation, setExplanation] = useState<string | null>(null)
  const [explanationRequested, setExplanationRequested] = useState(false)
  const [explanationState, setExplanationState] = useState<ExplanationState>('idle')
  const [consoleEntries, setConsoleEntries] = useState<ConsoleEntry[]>([])
  const workerRef = useRef<Worker | null>(null)
  const timeoutRef = useRef<number | null>(null)

  const language = getLanguage(moduleSlug)
  const isJsModule = language === 'javascript'
  const isHtmlOrCss = language === 'html' || language === 'css'
  const isCssModule = language === 'css'
  const htmlScaffold = formatHtmlScaffold(exercise.previewFixtureHtml)
  const selectorReference = (exercise.targetSelectors ?? []).filter(
    (selector) => selector.trim().length > 0
  )
  const shouldShowCssContext = isCssModule && (htmlScaffold || selectorReference.length > 0)

  const cleanupWorker = useCallback(() => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }

    workerRef.current?.terminate()
    workerRef.current = null
  }, [])

  useEffect(() => {
    return () => {
      cleanupWorker()
    }
  }, [cleanupWorker])

  function validate(currentCode: string): boolean {
    if (currentCode.trim().length === 0) return false

    // The rubric is a JSON object: { checks: string[], hints: string[] }
    // We extract HTML tags and keywords from the checks descriptions
    // and verify they appear in the user's code.
    try {
      const rubric = JSON.parse(exercise.evaluationRubric) as {
        checks?: string[]
      }
      const checks = rubric.checks ?? []

      if (checks.length === 0) return currentCode.trim().length > 0

      const lowerCode = currentCode.toLowerCase()

      // Extract HTML tag names mentioned in check descriptions (e.g. "h1", "h2", "p", "ul", "li")
      const TAG_PATTERN = /\b(h[1-6]|p|ul|ol|li|a|img|div|span|section|article|main|header|footer|nav|form|input|button|table|tr|td|th)\b/gi

      return checks.every((check) => {
        const tags = check.match(TAG_PATTERN) ?? []
        if (tags.length > 0) {
          // Every tag mentioned in the check must appear in user's code
          return tags.every((tag) => lowerCode.includes(`<${tag.toLowerCase()}`))
        }
        // No tags found in check — this is a natural language description
        // (e.g. "Valid closing tags", "Has meaningful paragraph text").
        // We cannot validate it with keyword matching, so we pass it.
        return true
      })
    } catch {
      // Fallback: if rubric is not valid JSON, treat as comma-separated keywords
      const keywords = exercise.evaluationRubric
        .split(',')
        .map((k) => k.trim().toLowerCase())
        .filter(Boolean)
      if (keywords.length === 0) return currentCode.trim().length > 0
      const lowerCode = currentCode.toLowerCase()
      return keywords.every((k) => lowerCode.includes(k))
    }
  }

  const runJs = useCallback(
    (currentCode: string) => {
      cleanupWorker()
      setConsoleEntries([])

      const worker = new Worker('/js-worker.js')
      workerRef.current = worker

      worker.onmessage = (event: MessageEvent<WorkerMessage>) => {
        if (timeoutRef.current !== null) {
          window.clearTimeout(timeoutRef.current)
          timeoutRef.current = null
        }

        const { type, data } = event.data
        if (!type || !isConsoleEntryType(type) || !Array.isArray(data)) {
          return
        }

        setConsoleEntries((previousEntries) => [
          ...previousEntries,
          {
            type,
            data: data.map((entry) => String(entry)),
          },
        ])
      }

      worker.onerror = (event: ErrorEvent) => {
        if (timeoutRef.current !== null) {
          window.clearTimeout(timeoutRef.current)
          timeoutRef.current = null
        }

        setConsoleEntries((previousEntries) => [
          ...previousEntries,
          {
            type: 'error',
            data: [event.message || 'Error desconocido'],
          },
        ])
      }

      timeoutRef.current = window.setTimeout(() => {
        worker.terminate()

        if (workerRef.current === worker) {
          workerRef.current = null
        }

        timeoutRef.current = null

        setConsoleEntries((previousEntries) => [
          ...previousEntries,
          {
            type: 'error',
            data: ['Tiempo de ejecución agotado (5s)'],
          },
        ])
        setExerciseState('failed')
      }, 5000)

      worker.postMessage(currentCode)
    },
    [cleanupWorker]
  )

  async function handleRun() {
    setAiResult(null)
    setExerciseState('running')

    const currentCode = code

    if (isJsModule) {
      runJs(currentCode)
      await new Promise((resolve) => {
        window.setTimeout(resolve, 500)
      })
    }

    setExerciseState('evaluating')

    try {
      const result = await evaluateAndSaveAttempt({
        exerciseId: exercise.id,
        code: currentCode,
        exercise: {
          title: exercise.title,
          description: exercise.description,
          evaluationRubric: exercise.evaluationRubric,
          previewFixtureHtml: exercise.previewFixtureHtml,
          targetSelectors: exercise.targetSelectors,
        },
      })

      const nextAiResult =
        parseAiResult(result.aiFeedback) ?? {
          score: result.aiScore,
          feedback: [
            result.passed
              ? 'La evaluación con IA aprobó tu solución.'
              : 'La evaluación con IA encontró puntos a corregir en tu solución.',
          ],
          passed: result.passed,
        }

      setAiResult(nextAiResult)
      setAttemptId(result.attemptId)
      setExplanationRequested(result.explanationRequested)
      setExplanation(null)
      setExplanationState('idle')
      setExerciseState(nextAiResult.score >= 70 ? 'passed' : 'failed')
    } catch {
      const fallbackResult = buildHeuristicFallbackResult(validate(currentCode))

      setAiResult(fallbackResult)
      setExerciseState(fallbackResult.passed ? 'passed' : 'failed')

      void saveAttempt({
        exerciseId: exercise.id,
        lessonId,
        code: currentCode,
        passed: fallbackResult.passed,
      }).catch(() => undefined)
    }
  }

  function handleReset() {
    cleanupWorker()
    setCode(exercise.starterCode)
    setExerciseState('idle')
    setAiResult(null)
    setAttemptId(null)
    setExplanation(null)
    setExplanationRequested(false)
    setExplanationState('idle')
    setConsoleEntries([])
  }

  async function handleExplainConcept() {
    if (!attemptId || explanationState !== 'idle' || explanationRequested) {
      return
    }

    setExplanationState('loading')

    const result = await explainConcept(attemptId)

    if (!result.success) {
      setExplanationState('error')
      return
    }

    setExplanation(result.explanation)
    setExplanationRequested(result.explanationRequested)
    setExplanationState('loaded')
  }

  const badge = STATE_BADGE[exerciseState]
  const isRunning = exerciseState === 'running' || exerciseState === 'evaluating'
  const shouldShowAiResult =
    aiResult !== null && (exerciseState === 'passed' || exerciseState === 'failed')
  const scoreBadgeClassName =
    aiResult === null
      ? ''
      : aiResult.score >= 70
        ? 'bg-green-100 text-green-800'
        : aiResult.score >= 50
          ? 'bg-yellow-100 text-yellow-800'
          : 'bg-red-100 text-red-800'

  return (
    <article
      className={`rounded-xl border-2 bg-slate-900/60 p-5 transition-colors duration-300 ${STATE_STYLES[exerciseState]}`}
    >
      <header className="mb-4 flex items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-300">
            {EXERCISE_TYPE_LABEL[exercise.type] ?? exercise.type} #{exercise.order}
          </p>
          <h3 className="text-base font-semibold text-slate-100">{exercise.title}</h3>
          <p className="text-sm text-slate-400">{exercise.description}</p>
        </div>

        {badge ? (
          <span
            className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${badge.className}`}
          >
            {badge.label}
          </span>
        ) : null}
      </header>

      <div className="mb-4">
        <MonacoEditorWrapper
          value={code}
          language={language}
          onChange={setCode}
          height="280px"
        />
      </div>

      {shouldShowCssContext ? (
        <details className="group mb-4 rounded-lg border border-cyan-500/30 bg-slate-950/70">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-4 text-sm font-semibold text-slate-100 marker:hidden">
            <span>Ver HTML y selectores disponibles</span>
            <span className="text-xs font-medium text-cyan-200 transition-transform group-open:rotate-180">
              ▼
            </span>
          </summary>

          <div className="border-t border-cyan-500/20 px-4 pb-4">
            <p className="mb-3 mt-3 text-xs leading-5 text-slate-400">
              Usá esta estructura como mapa: tu CSS se aplica sobre este HTML de la vista
              previa. No tenés que escribir este HTML, solo apuntar bien los selectores.
            </p>

            {htmlScaffold ? (
              <pre className="max-h-56 overflow-auto rounded-lg border border-slate-800 bg-slate-900 p-3 text-xs leading-5 text-slate-200">
                <code>{htmlScaffold}</code>
              </pre>
            ) : null}

            {selectorReference.length > 0 ? (
              <div className="mt-3">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-cyan-200">
                  Selectores útiles
                </p>
                <ul className="flex flex-wrap gap-2">
                  {selectorReference.map((selector) => (
                    <li key={selector}>
                      <code className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 text-xs text-cyan-100">
                        {selector}
                      </code>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </details>
      ) : null}

      {isHtmlOrCss ? (
        <div className="mb-4">
          <HtmlPreview
            code={code}
            moduleSlug={moduleSlug}
            previewFixtureHtml={exercise.previewFixtureHtml ?? undefined}
            targetSelectors={exercise.targetSelectors ?? []}
          />
        </div>
      ) : null}

      {isJsModule ? (
        <div className="mb-4">
          <JsConsole entries={consoleEntries} />
        </div>
      ) : null}

      {exerciseState === 'evaluating' ? (
        <div className="mb-4 rounded-lg border border-purple-500 bg-purple-500/10 p-4 text-sm text-purple-100">
          <div className="flex items-center gap-3">
            <span className="h-3 w-3 animate-pulse rounded-full bg-purple-300" />
            <span>Analizando tu código con IA...</span>
          </div>
        </div>
      ) : null}

      {shouldShowAiResult ? (
        <div className="mb-4 grid gap-4">
          {explanationState === 'loaded' && explanation ? (
            <div className="grid gap-4 md:grid-cols-2">
              <section className="rounded-lg border border-slate-700 bg-slate-950/50 p-4">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                  <h4 className="text-sm font-semibold text-slate-100">Feedback de la evaluación</h4>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${scoreBadgeClassName}`}
                  >
                    Puntaje: {aiResult.score}/100
                  </span>
                </div>

                <ul className="list-disc space-y-2 pl-5 text-sm text-slate-300">
                  {aiResult.feedback.map((item) => (
                    <li key={`${aiResult.score}-${item}`}>{item}</li>
                  ))}
                </ul>

                {aiResult.hint ? (
                  <p className="mt-3 text-sm italic text-slate-400">Pista: {aiResult.hint}</p>
                ) : null}

                {aiResult.fallback === true ? (
                  <p className="mt-3 text-xs text-slate-500">Evaluación local (sin conexión a IA)</p>
                ) : null}
              </section>

              <section className="rounded-lg border border-cyan-700 bg-cyan-950/20 p-4">
                <h4 className="mb-3 text-sm font-semibold text-cyan-100">Explicación del concepto</h4>
                <p className="text-sm leading-relaxed text-slate-200">{explanation}</p>
              </section>
            </div>
          ) : (
            <section className="rounded-lg border border-slate-700 bg-slate-950/50 p-4">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                <h4 className="text-sm font-semibold text-slate-100">Feedback de la evaluación</h4>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${scoreBadgeClassName}`}
                >
                  Puntaje: {aiResult.score}/100
                </span>
              </div>

              <ul className="list-disc space-y-2 pl-5 text-sm text-slate-300">
                {aiResult.feedback.map((item) => (
                  <li key={`${aiResult.score}-${item}`}>{item}</li>
                ))}
              </ul>

              {aiResult.hint ? (
                <p className="mt-3 text-sm italic text-slate-400">Pista: {aiResult.hint}</p>
              ) : null}

              {aiResult.fallback === true ? (
                <p className="mt-3 text-xs text-slate-500">Evaluación local (sin conexión a IA)</p>
              ) : null}
            </section>
          )}

          {aiResult.score < 60 && !explanationRequested && explanationState === 'idle' ? (
            <button
              onClick={() => {
                void handleExplainConcept()
              }}
              disabled={!attemptId}
              className="w-full rounded-lg border border-cyan-600 bg-cyan-600/10 px-4 py-2 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-600/20 disabled:cursor-not-allowed disabled:opacity-50 md:w-auto"
            >
              ¿Por qué fallé?
            </button>
          ) : null}

          {explanationRequested && explanationState === 'idle' ? (
            <p className="text-sm text-slate-400">Ya pediste la explicación para este intento.</p>
          ) : null}

          {explanationState === 'loading' ? (
            <div className="flex items-center gap-3 text-sm text-cyan-200">
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-cyan-400 border-t-transparent" />
              <span>Generando explicación...</span>
            </div>
          ) : null}

          {explanationState === 'error' ? (
            <div className="flex flex-col gap-2">
              <p className="text-sm text-red-300">
                No se pudo generar la explicación. Intentá de nuevo.
              </p>
              <button
                onClick={() => {
                  setExplanationState('idle')
                }}
                className="w-full rounded-lg border border-cyan-600 bg-cyan-600/10 px-4 py-2 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-600/20 md:w-auto"
              >
                Reintentar
              </button>
            </div>
          ) : null}
        </div>
      ) : null}

      <div className="flex flex-wrap gap-3">
        <button
          onClick={() => {
            void handleRun()
          }}
          disabled={isRunning}
          className="rounded-lg bg-cyan-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-cyan-500 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {exerciseState === 'running'
            ? 'Ejecutando...'
            : exerciseState === 'evaluating'
              ? 'Analizando...'
              : 'Ejecutar / Verificar'}
        </button>

        <button
          onClick={handleReset}
          className="rounded-lg border border-slate-600 px-4 py-2 text-sm font-semibold text-slate-300 transition hover:border-slate-400 hover:text-slate-100"
        >
          Reiniciar
        </button>
      </div>

      <p className="mt-3 text-sm text-slate-400">{STATE_MESSAGE[exerciseState]}</p>
    </article>
  )
}
