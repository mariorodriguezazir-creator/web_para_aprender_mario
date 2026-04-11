'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

interface BlockedCountdownProps {
  unlocksAt: Date | string
  entityLabel?: string
}

export function BlockedCountdown({
  unlocksAt,
  entityLabel = 'este desafío',
}: BlockedCountdownProps) {
  const router = useRouter()
  const unlockTime = new Date(unlocksAt).getTime()

  const [remaining, setRemaining] = useState(() =>
    Math.max(0, unlockTime - Date.now())
  )

  useEffect(() => {
    if (remaining <= 0) {
      router.refresh()
      return
    }

    const interval = setInterval(() => {
      const ms = Math.max(0, unlockTime - Date.now())
      setRemaining(ms)

      if (ms <= 0) {
        clearInterval(interval)
        router.refresh()
      }
    }, 1000)

    return () => clearInterval(interval)
  }, [unlockTime, remaining, router])

  const hours = Math.floor(remaining / (1000 * 60 * 60))
  const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60))
  const seconds = Math.floor((remaining % (1000 * 60)) / 1000)

  const pad = (n: number) => String(n).padStart(2, '0')
  const timeString = `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`

  if (remaining <= 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-16 text-center">
        <p className="text-lg font-semibold text-green-400">
          ¡Bloqueo levantado! Recargando...
        </p>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center justify-center gap-6 py-16 text-center">
      <div className="text-6xl">🔒</div>
      <div>
        <h2 className="mb-2 text-2xl font-bold text-white">
          Acceso temporalmente bloqueado
        </h2>
        <p className="max-w-md text-zinc-400">
          Fallaste 3 veces seguidas en {entityLabel}. Tomá un descanso, repasá el
          material y volvé cuando estés listo.
        </p>
      </div>
      <div className="rounded-xl border border-zinc-700 bg-zinc-800 px-10 py-6">
        <p className="mb-2 text-sm uppercase tracking-widest text-zinc-400">
          Podés intentarlo de nuevo en
        </p>
        <p className="font-mono text-4xl font-bold tabular-nums text-amber-400">
          {timeString}
        </p>
      </div>
      <p className="text-sm text-zinc-500">El acceso se restaura automáticamente.</p>
    </div>
  )
}
