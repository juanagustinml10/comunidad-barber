'use client'

import { useCallback, useEffect, useState } from 'react'
import InscriptionTable from './InscriptionTable'
import type { Inscription } from './types'
import { EVENT } from '../../lib/event'
import Icon, { type IconName } from '../ui/Icon'

type Stat = {
  label: string
  value: number
  icon: IconName
  tone: string
  hint?: string
}

export default function Dashboard() {
  const [inscriptions, setInscriptions] = useState<Inscription[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [sessionExpired, setSessionExpired] = useState(false)

  const loadInscriptions = useCallback(async () => {
    setError('')
    try {
      const response = await fetch('/api/inscripcion', { cache: 'no-store' })

      if (response.status === 401) {
        setSessionExpired(true)
        return
      }

      const data = await response.json()
      if (!response.ok) {
        throw new Error(data.error || 'No se pudieron cargar las inscripciones')
      }

      setInscriptions(data.inscriptions ?? [])
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : 'No se pudieron cargar las inscripciones'
      )
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadInscriptions()
  }, [loadInscriptions])

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' })
    window.location.href = '/admin'
  }

  const confirmed = inscriptions.filter((item) => item.status === 'CONFIRMED').length
  const pending = inscriptions.filter((item) => item.status === 'PENDING').length
  const cancelled = inscriptions.filter((item) => item.status === 'CANCELLED').length

  const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000
  const recent = inscriptions.filter(
    (item) => new Date(item.registeredAt).getTime() >= weekAgo
  ).length

  const availableSlots = Math.max(
    0,
    EVENT.capacity - (confirmed + pending)
  )

  const stats: Stat[] = [
    {
      label: 'Total inscriptos',
      value: inscriptions.length,
      icon: 'users',
      tone: 'text-bone',
    },
    {
      label: 'Últimos 7 días',
      value: recent,
      icon: 'calendar',
      tone: 'text-brass',
    },
    {
      label: 'Confirmadas',
      value: confirmed,
      icon: 'check',
      tone: 'text-emerald-400',
    },
    {
      label: 'Pendientes',
      value: pending,
      icon: 'clock',
      tone: 'text-amber-300',
    },
    {
      label: 'Cupos disponibles',
      value: availableSlots,
      icon: 'pin',
      tone: 'text-sky-300',
      hint: `Capacidad configurada: ${EVENT.capacity}`,
    },
  ]

  if (sessionExpired) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-ink px-4">
        <div className="w-full max-w-sm rounded-2xl border border-line bg-carbon p-8 text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-brass/30 bg-brass/5 text-brass">
            <Icon name="clock" className="h-5 w-5" />
          </span>
          <h1 className="mt-5 font-display text-3xl uppercase leading-none text-bone">
            Sesión expirada
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Volvé a iniciar sesión para acceder al panel.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-brass px-6 py-3 text-[11px] font-bold uppercase tracking-[0.18em] text-ink transition-colors hover:bg-brass-soft"
          >
            Iniciar sesión
          </button>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-ink text-bone">
      <header className="border-b border-line bg-ink/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <a href="/" className="group flex min-h-[44px] items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-brass/40 bg-brass/5 text-brass transition-colors group-hover:border-brass/80">
              <Icon name="scissors" className="h-4 w-4" />
            </span>
            <span>
              <span className="block font-display text-lg uppercase leading-none tracking-[0.12em] text-bone">
                Panel
              </span>
              <span className="mt-0.5 block text-[11px] uppercase tracking-[0.18em] text-muted">
                {EVENT.shortName}
              </span>
            </span>
          </a>

          <div className="flex items-center gap-2">
            <a
              href="/"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-line px-3.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted transition-colors hover:border-bone/40 hover:text-bone sm:px-4"
            >
              <Icon name="arrow-up-right" className="h-4 w-4" />
              <span className="hidden sm:inline">Ver sitio</span>
            </a>
            <button
              onClick={handleLogout}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-line px-3.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted transition-colors hover:border-[#a85450]/60 hover:text-[#e6a19c] sm:px-4"
            >
              <Icon name="logout" className="h-4 w-4" />
              <span className="hidden sm:inline">Cerrar sesión</span>
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-brass">
              Inscripciones
            </p>
            <h1 className="mt-2 font-display text-4xl uppercase leading-none tracking-[0.02em] sm:text-5xl">
              Panel del evento
            </h1>
            <p className="mt-2 text-sm text-muted">
              {EVENT.shortName} · {EVENT.status}
            </p>
          </div>
          <p className="text-[11px] uppercase tracking-[0.16em] text-muted">
            Gestión de participantes
          </p>
        </div>

        <section
          aria-label="Indicadores"
          className="mt-7 grid grid-cols-2 gap-3 sm:mt-8 sm:grid-cols-3 lg:grid-cols-5"
        >
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`rounded-xl border border-line bg-carbon p-4 sm:p-5 ${
                index === stats.length - 1 ? 'col-span-2 sm:col-span-1' : ''
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-[11px] font-semibold uppercase leading-snug tracking-[0.14em] text-muted">
                  {stat.label}
                </p>
                <Icon
                  name={stat.icon}
                  className={`h-4 w-4 shrink-0 ${stat.tone}`}
                />
              </div>
              <p
                className={`mt-3 font-display text-3xl leading-none tracking-[0.02em] sm:text-4xl ${stat.tone}`}
              >
                {stat.value}
              </p>
              {stat.hint && (
                <p className="mt-1.5 text-[11px] text-muted">{stat.hint}</p>
              )}
            </div>
          ))}
        </section>

        {error && (
          <div
            role="alert"
            className="mt-6 rounded-lg border border-[#a85450]/50 bg-[#a85450]/10 p-4 text-sm text-[#e6a19c]"
          >
            {error}
          </div>
        )}

        <div className="mt-6 sm:mt-8">
          {loading ? (
            <div className="flex min-h-[260px] items-center justify-center rounded-2xl border border-line bg-carbon">
              <div
                className="h-8 w-8 animate-spin rounded-full border-2 border-line border-t-brass"
                aria-label="Cargando inscripciones"
              />
            </div>
          ) : (
            <InscriptionTable
              inscriptions={inscriptions}
              cancelledCount={cancelled}
              onRefresh={loadInscriptions}
            />
          )}
        </div>
      </div>
    </main>
  )
}
