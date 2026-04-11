'use client'

import { type CapstoneAttempt } from '@prisma/client'
import { useState } from 'react'

import { evaluateCapstone } from '@/app/actions/capstones'
import { BlockedCountdown } from '@/components/block/BlockedCountdown'
import { CapstoneBrief } from '@/components/capstone/CapstoneBrief'
import { CapstoneEditor } from '@/components/capstone/CapstoneEditor'
import { CapstoneFeedback } from '@/components/capstone/CapstoneFeedback'
import { type CapstoneEvaluationResult } from '@/lib/types/capstone'

const ERROR_MESSAGES: Record<string, string> = {
  capstone_blocked:
    'Superaste el máximo de intentos fallidos. Esperá hasta que termine el bloqueo temporal.',
}

type CapstoneWorkspaceProps = {
  capstone: {
    id: string
    title: string
    description: string
    brief: string
    initialCode: string
    language: string
  }
  initialStatus: {
    hasPassed: boolean
    bestAttempt: CapstoneAttempt | null
    attempts: number
  }
}

function isCriterionResult(value: unknown): value is CapstoneEvaluationResult['functionality'] {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false
  }

  const candidate = value as Record<string, unknown>

  return (
    typeof candidate.score === 'number' &&
    typeof candidate.passed === 'boolean' &&
    typeof candidate.feedback === 'string'
  )
}

function isCapstoneEvaluationResult(value: unknown): value is CapstoneEvaluationResult {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false
  }

  const candidate = value as Record<string, unknown>

  return (
    isCriterionResult(candidate.functionality) &&
    isCriterionResult(candidate.codeQuality) &&
    isCriterionResult(candidate.architecture) &&
    isCriterionResult(candidate.bestPractices) &&
    isCriterionResult(candidate.errorHandling) &&
    isCriterionResult(candidate.documentation) &&
    isCriterionResult(candidate.performance) &&
    isCriterionResult(candidate.accessibility) &&
    typeof candidate.totalScore === 'number' &&
    typeof candidate.overallFeedback === 'string' &&
    typeof candidate.passed === 'boolean'
  )
}

function parseStoredEvaluationResult(bestAttempt: CapstoneAttempt | null): CapstoneEvaluationResult | undefined {
  if (!bestAttempt) {
    return undefined
  }

  const storedFeedback = bestAttempt.aiFeedback

  return isCapstoneEvaluationResult(storedFeedback) ? storedFeedback : undefined
}

export function CapstoneWorkspace({ capstone, initialStatus }: CapstoneWorkspaceProps) {
  const [evaluationResult, setEvaluationResult] = useState<CapstoneEvaluationResult | undefined>(
    () => parseStoredEvaluationResult(initialStatus.bestAttempt)
  )
  const [isEvaluating, setIsEvaluating] = useState(false)
  const [error, setError] = useState<string | undefined>()
  const [attempts, setAttempts] = useState(initialStatus.attempts)
  const [hasPassed, setHasPassed] = useState(initialStatus.hasPassed)
  const [blockUntil, setBlockUntil] = useState<Date | null>(null)

  async function handleEvaluate(code: string) {
    setIsEvaluating(true)
    setError(undefined)

    try {
      const response = await evaluateCapstone(capstone.id, code)

      if (response.error === 'capstone_blocked' && response.unlocksAt) {
        setBlockUntil(new Date(response.unlocksAt))
        return
      }

      if (!response.success || !response.result) {
        setError(
          response.error
            ? (ERROR_MESSAGES[response.error] ?? response.error)
            : 'No pudimos procesar la evaluación del capstone.'
        )
        return
      }

      const nextResult = response.result

      setEvaluationResult(nextResult)
      setAttempts((currentAttempts) => currentAttempts + 1)
      setHasPassed((currentHasPassed) => currentHasPassed || nextResult.passed)
    } catch {
      setError('Ocurrió un error inesperado al evaluar el capstone. Probá de nuevo.')
    } finally {
      setIsEvaluating(false)
    }
  }

  if (blockUntil) {
    return <BlockedCountdown unlocksAt={blockUntil} entityLabel="este capstone" />
  }

  return (
    <section className="mx-auto w-full max-w-[1800px] space-y-6">
      <div className="space-y-2">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">
          DevLearn Capstone
        </p>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-50">Workspace final</h1>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)_minmax(0,1fr)]">
        <CapstoneBrief
          title={capstone.title}
          description={capstone.description}
          brief={capstone.brief}
          language={capstone.language}
          hasPassed={hasPassed}
          attempts={attempts}
        />

        <CapstoneEditor
          capstoneId={capstone.id}
          initialCode={capstone.initialCode}
          language={capstone.language}
          isEvaluating={isEvaluating}
          onEvaluate={(code) => {
            void handleEvaluate(code)
          }}
        />

        <CapstoneFeedback
          result={evaluationResult}
          isLoading={isEvaluating}
          error={error}
        />
      </div>
    </section>
  )
}
