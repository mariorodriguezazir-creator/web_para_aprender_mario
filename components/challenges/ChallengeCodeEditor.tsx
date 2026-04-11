'use client'

import { useEffect, useMemo, useState } from 'react'

import { MonacoEditorWrapper } from '@/components/editor/monaco-editor-wrapper'

type ChallengeCodeEditorProps = {
  challengeId: string
  starterCode: string
  language: string
  isSubmitting: boolean
  onSubmit: (code: string) => void
}

const LANGUAGE_MAP: Record<string, string> = {
  js: 'javascript',
  ts: 'typescript',
}

export function ChallengeCodeEditor({
  challengeId,
  starterCode,
  language,
  isSubmitting,
  onSubmit,
}: ChallengeCodeEditorProps) {
  const storageKey = useMemo(() => `challenge-code-${challengeId}`, [challengeId])
  const [code, setCode] = useState(starterCode)

  useEffect(() => {
    if (typeof window === 'undefined') {
      return
    }

    const storedCode = window.localStorage.getItem(storageKey)
    setCode(storedCode ?? starterCode)
  }, [starterCode, storageKey])

  useEffect(() => {
    if (typeof window === 'undefined') {
      return
    }

    window.localStorage.setItem(storageKey, code)
  }, [code, storageKey])

  const editorLanguage = LANGUAGE_MAP[language] ?? language

  return (
    <section className="flex h-full min-h-[640px] flex-col rounded-2xl border border-slate-700 bg-slate-900/70 p-5 shadow-lg">
      <header className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <h2 className="text-lg font-semibold text-slate-100">Editor del challenge</h2>
          <p className="text-sm text-slate-400">
            El código se guarda automáticamente en tu navegador.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onSubmit(code)}
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-cyan-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-cyan-500 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              Evaluando...
            </>
          ) : (
            'Evaluar solución'
          )}
        </button>
      </header>

      <div className="min-h-0 flex-1">
        <MonacoEditorWrapper
          value={code}
          language={editorLanguage}
          onChange={setCode}
          height="100%"
        />
      </div>
    </section>
  )
}
