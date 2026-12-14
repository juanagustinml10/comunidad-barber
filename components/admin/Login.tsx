'use client'

import { useState } from 'react'
import { EVENT } from '../../lib/event'
import Icon from '../ui/Icon'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Credenciales inválidas')
      }

      // La cookie httpOnly la setea el servidor. Recargamos para renderizar
      // el dashboard desde el Server Component.
      window.location.href = '/admin'
    } catch (error) {
      setError(
        error instanceof Error ? error.message : 'No se pudo iniciar sesión'
      )
      setIsLoading(false)
    }
  }

  const inputClass =
    'min-h-[50px] w-full rounded-lg border border-line bg-carbon px-4 py-3 text-[15px] text-bone placeholder:text-white/25 transition-colors focus:border-brass focus:outline-none focus:ring-1 focus:ring-brass/30'

  const labelClass =
    'mb-2 block text-[11px] font-semibold uppercase tracking-[0.16em] text-muted'

  return (
    <main className="min-h-screen bg-ink lg:grid lg:grid-cols-2">
      <aside className="relative hidden overflow-hidden lg:flex">
        <img
          src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=1400&q=80"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/45 to-ink" />
        <div className="relative z-10 flex h-full w-full flex-col justify-between p-10 xl:p-14">
          <a href="/" className="group flex w-fit items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-brass/40 bg-brass/10 text-brass">
              <Icon name="scissors" className="h-4 w-4" />
            </span>
            <span className="font-display text-xl uppercase leading-none tracking-[0.12em] text-bone">
              {EVENT.shortName}
            </span>
          </a>

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-brass">
              Panel administrativo
            </p>
            <p className="mt-4 font-display text-4xl uppercase leading-[0.92] tracking-[0.01em] text-bone xl:text-5xl">
              Todo el encuentro,
              <br />
              en un solo lugar.
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-bone/60">
              Gestioná las inscripciones, confirmá participantes y seguí el
              crecimiento de la jornada.
            </p>
          </div>
        </div>
      </aside>

      <div className="flex min-h-screen items-center justify-center px-4 py-10 sm:px-8">
        <div className="w-full max-w-sm">
          <a
            href="/"
            className="flex w-fit items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted transition-colors hover:text-bone"
          >
            <span aria-hidden="true">←</span> Volver al sitio
          </a>

          <div className="mt-10 flex items-center gap-3 lg:hidden">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-brass/40 bg-brass/5 text-brass">
              <Icon name="scissors" className="h-4 w-4" />
            </span>
            <span className="font-display text-xl uppercase leading-none tracking-[0.12em] text-bone">
              {EVENT.shortName}
            </span>
          </div>

          <h1 className="mt-8 font-display text-4xl uppercase leading-none tracking-[0.02em] text-bone lg:mt-12">
            Ingresar
          </h1>
          <p className="mt-2 text-sm text-muted">
            Accedé con tus credenciales de organizador.
          </p>

          {error && (
            <div
              role="alert"
              className="mt-6 rounded-lg border border-[#a85450]/50 bg-[#a85450]/10 p-4 text-sm text-[#e6a19c]"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            <div>
              <label htmlFor="admin-email" className={labelClass}>
                Correo electrónico
              </label>
              <input
                id="admin-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
                autoComplete="email"
                className={inputClass}
                placeholder="admin@ejemplo.com"
              />
            </div>

            <div>
              <label htmlFor="admin-password" className={labelClass}>
                Contraseña
              </label>
              <input
                id="admin-password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
                autoComplete="current-password"
                className={inputClass}
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-brass px-6 py-3 text-[11px] font-bold uppercase tracking-[0.18em] text-ink transition-colors hover:bg-brass-soft disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoading ? 'Ingresando…' : 'Ingresar'}
              {!isLoading && <Icon name="arrow-right" className="h-4 w-4" />}
            </button>
          </form>

          <p className="mt-6 text-xs leading-relaxed text-muted">
            El acceso está reservado al equipo organizador del evento.
          </p>
        </div>
      </div>
    </main>
  )
}
