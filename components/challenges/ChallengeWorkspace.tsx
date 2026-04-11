'use client'

import { useState } from 'react'

import { submitChallengeAttempt } from '@/app/actions/challenges'
import { BlockedCountdown } from '@/components/block/BlockedCountdown'
import { ChallengeCodeEditor } from '@/components/challenges/ChallengeCodeEditor'
import { ChallengeProblem } from '@/components/challenges/ChallengeProblem'
import { ChallengeResult } from '@/components/challenges/ChallengeResult'
import { type ChallengeWithStatus } from '@/lib/types/challenges'

type ChallengeWorkspaceProps = {
  challenge: ChallengeWithStatus
}

type WorkspaceResult = {
  passed: boolean
  score: number
  feedback: unknown
}

const ERROR_MESSAGES: Record<string, string> = {
  auth_required: 'Tenés que iniciar sesión para evaluar tu solución.',
  level_locked: 'Completá el nivel anterior para desbloquear este challenge.',
  challenge_not_found: 'No encontramos el challenge solicitado.',
  empty_code: 'Escribí algo de código antes de enviar la solución.',
  challenge_blocked: 'Superaste el máximo de intentos fallidos. Esperá hasta que termine el bloqueo temporal.',
}

export function ChallengeWorkspace({ challenge }: ChallengeWorkspaceProps) {
  const [result, setResult] = useState<WorkspaceResult | undefined>(() =>
    challenge.status === 'passed'
      ? {
          passed: true,
          score: challenge.bestScore ?? 70,
          feedback: 'Ya habías aprobado este challenge. Podés volver a enviarlo si querés mejorar tu solución.',
        }
      : undefined
  )
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | undefined>()
  const [attempts, setAttempts] = useState(challenge.attempts)
  const [hasPassed, setHasPassed] = useState(challenge.status === 'passed')
  const [bestScore, setBestScore] = useState<number | null>(challenge.bestScore)
  const [blockUntil, setBlockUntil] = useState<Date | null>(null)

  async function handleSubmit(code: string) {
    setIsSubmitting(true)
    setError(undefined)

    try {
      const response = await submitChallengeAttempt(challenge.id, code)

      if (response.error === 'challenge_blocked' && response.unlocksAt) {
        setBlockUntil(new Date(response.unlocksAt))
        return
      }

      if (!response.success || response.passed === undefined || response.score === undefined) {
        setError(
          response.error ? (ERROR_MESSAGES[response.error] ?? response.error) : 'No pudimos evaluar tu solución.'
        )
        return
      }

      const passed = response.passed
      const score = response.score

      setResult({
        passed,
        score,
        feedback: response.feedback,
      })
      setAttempts((currentAttempts) => currentAttempts + 1)
      setBestScore((currentBestScore) =>
        currentBestScore === null ? score : Math.max(currentBestScore, score)
      )
      setHasPassed((currentHasPassed) => currentHasPassed || passed)
    } catch {
      setError('Ocurrió un error inesperado al evaluar el challenge. Probá de nuevo.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (blockUntil) {
    return <BlockedCountdown unlocksAt={blockUntil} entityLabel="este desafío" />
  }

  return (
    <section className="mx-auto w-full max-w-[1800px] space-y-6">
      <div className="space-y-2">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">
          DevLearn Challenge Hub
        </p>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-50">Workspace del challenge</h1>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)_minmax(0,1fr)]">
        <ChallengeProblem
          title={challenge.title}
          description={challenge.description}
          difficulty={challenge.difficulty}
          language={challenge.language}
          bestScore={bestScore}
          attempts={attempts}
          hasPassed={hasPassed}
        />

        <ChallengeCodeEditor
          challengeId={challenge.id}
          starterCode={challenge.starterCode}
          language={challenge.language}
          isSubmitting={isSubmitting}
          onSubmit={(code) => {
            void handleSubmit(code)
          }}
        />

        <ChallengeResult result={result} isLoading={isSubmitting} error={error} />
      </div>
    </section>
  )
}
