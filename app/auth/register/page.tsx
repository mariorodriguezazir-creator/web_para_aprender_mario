'use client'

import Link from 'next/link'
import { useState, useTransition } from 'react'

import { signUp } from '@/app/actions/auth'

export default function RegisterPage() {
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()

  function handleSubmit(formData: FormData) {
    const password = formData.get('password') as string
    const confirm = formData.get('confirm') as string

    if (password !== confirm) {
      setSuccess(null)
      setError('Las contraseñas no coinciden')
      return
    }

    setError(null)

    startTransition(async () => {
      const result = await signUp(formData)

      if (result?.error) {
        setSuccess(null)
        setError(result.error)
      }

      if (result?.success) {
        setError(null)
        setSuccess(result.success)
      }
    })
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-950">
      <div className="w-full max-w-sm rounded-2xl border border-gray-800 bg-gray-900 p-8">
        <h1 className="mb-6 text-2xl font-bold text-white">Crear cuenta</h1>

        {success ? (
          <div className="text-center text-sm text-green-400">{success}</div>
        ) : (
          <form action={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-sm text-gray-400" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none"
                placeholder="mario@example.com"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm text-gray-400" htmlFor="password">
                Contraseña
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                minLength={6}
                className="rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none"
                placeholder="••••••••"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm text-gray-400" htmlFor="confirm">
                Confirmar contraseña
              </label>
              <input
                id="confirm"
                name="confirm"
                type="password"
                required
                className="rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none"
                placeholder="••••••••"
              />
            </div>

            {error ? <p className="text-sm text-red-400">{error}</p> : null}

            <button
              type="submit"
              disabled={isPending}
              className="mt-2 rounded-lg bg-blue-600 px-4 py-2 font-medium text-white transition-colors hover:bg-blue-500 disabled:opacity-50"
            >
              {isPending ? 'Creando cuenta...' : 'Registrarse'}
            </button>
          </form>
        )}

        <p className="mt-4 text-center text-sm text-gray-400">
          ¿Ya tenés cuenta?{' '}
          <Link href="/auth/login" className="text-blue-400 hover:underline">
            Iniciá sesión
          </Link>
        </p>
      </div>
    </div>
  )
}
