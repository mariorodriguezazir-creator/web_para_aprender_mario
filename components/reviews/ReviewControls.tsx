'use client'

import { useState } from 'react'

import type { SM2Quality } from '@/lib/utils/sm2'

interface ReviewControlsProps {
  onSubmit: (quality: SM2Quality) => Promise<void>
  disabled?: boolean
}

const QUALITY_OPTIONS: {
  label: string
  quality: SM2Quality
  description: string
  className: string
}[] = [
  {
    label: 'Again',
    quality: 0,
    description: 'No recuerdo',
    className:
      'border-red-500/40 bg-red-500/5 text-red-200 hover:bg-red-500/10 hover:border-red-400',
  },
  {
    label: 'Hard',
    quality: 3,
    description: 'Difícil',
    className:
      'border-amber-500/40 bg-amber-500/5 text-amber-200 hover:bg-amber-500/10 hover:border-amber-400',
  },
  {
    label: 'Good',
    quality: 4,
    description: 'Bien',
    className:
      'border-emerald-500/40 bg-emerald-500/5 text-emerald-200 hover:bg-emerald-500/10 hover:border-emerald-400',
  },
  {
    label: 'Easy',
    quality: 5,
    description: 'Fácil',
    className:
      'border-cyan-500/40 bg-cyan-500/5 text-cyan-200 hover:bg-cyan-500/10 hover:border-cyan-400',
  },
]

export function ReviewControls({ onSubmit, disabled = false }: ReviewControlsProps) {
  const [loading, setLoading] = useState(false)

  async function handleClick(quality: SM2Quality) {
    setLoading(true)

    try {
      await onSubmit(quality)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mt-6 space-y-4">
      <div className="text-center">
        <p className="text-sm font-semibold text-slate-100">¿Cuánto recordaste?</p>
        <p className="mt-1 text-sm text-slate-400">
          Elegí una opción para recalcular el próximo repaso con SM-2.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {QUALITY_OPTIONS.map(({ label, quality, description, className }) => (
          <button
            key={quality}
            type="button"
            onClick={() => {
              void handleClick(quality)
            }}
            disabled={disabled || loading}
            className={`rounded-2xl border p-4 text-left transition disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
          >
            <span className="block text-sm font-semibold">{label}</span>
            <span className="mt-1 block text-xs text-current/80">{description}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
