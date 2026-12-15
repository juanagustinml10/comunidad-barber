'use client'

import { useState } from 'react'
import { apiUrl } from '../../lib/api'
import Icon from '../ui/Icon'
import Reveal from '../ui/Reveal'
import SectionLabel from '../ui/SectionLabel'

type Result = {
  name: string
  status: string
  registeredAt: string
  reference: string
}

const STATUS_INFO: Record<
  string,
  { label: string; tone: string; border: string; bg: string; icon: 'clock' | 'check' | 'close'; description: string }
> = {
  PENDING: {
    label: 'Pendiente',
    tone: 'text-amber-300',
    border: 'border-amber-300/30',
    bg: 'bg-amber-300/5',
    icon: 'clock',
    description: 'Tu inscripción fue recibida y todavía no está confirmada.',
  },
  CONFIRMED: {
    label: 'Confirmada',
    tone: 'text-emerald-400',
    border: 'border-emerald-400/30',
    bg: 'bg-emerald-400/5',
    icon: 'check',
    description: 'Tu inscripción está aprobada. ¡Te esperamos!',
  },
  REJECTED: {
    label: 'Rechazada',
    tone: 'text-[#e6a19c]',
    border: 'border-[#a85450]/40',
    bg: 'bg-[#a85450]/5',
    icon: 'close',
    description: 'Tu inscripción no fue aprobada. Si tenés dudas, escribinos.',
  },
  CANCELLED: {
    label: 'Cancelada',
    tone: 'text-[#e6a19c]',
    border: 'border-[#a85450]/40',
    bg: 'bg-[#a85450]/5',
    icon: 'close',
    description: 'Esta inscripción fue cancelada.',
  },
}

function formatDate(value: string) {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '—'
  return date.toLocaleDateString('es-AR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })
}

export default function StatusCheck() {
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState<Result | null>(null)
  const [searched, setSearched] = useState(false)

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const value = query.trim()
    if (!value) {
      setError('Ingresá tu DNI o tu correo electrónico.')
      setResult(null)
      return
    }

    setLoading(true)
    setError('')
    setResult(null)
    setSearched(false)

    try {
      const response = await fetch(apiUrl('/api/inscripcion/consulta'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ dniOrEmail: value }),
      })
      const data = await response.json().catch(() => ({}))

      if (!response.ok) {
        if (response.status === 404) {
          setSearched(true)
          setError('')
          return
        }
        throw new Error(data.error || 'No se pudo consultar la inscripción.')
      }

      setResult(data.inscription as Result)
      setSearched(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo consultar la inscripción.')
    } finally {
      setLoading(false)
    }
  }

  const status = result ? STATUS_INFO[result.status] ?? {
    label: result.status,
    tone: 'text-bone',
    border: 'border-line',
    bg: 'bg-ink',
    icon: 'clock' as const,
    description: 'Estado de tu inscripción.',
  } : null

  return (
    <section
      id="consulta"
      className="scroll-mt-20 border-b border-line bg-ink py-14 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionLabel index="04">Tu inscripción</SectionLabel>
              <h2 className="mt-6 font-display text-[clamp(2.4rem,7vw,4rem)] uppercase leading-[0.92] tracking-[0.01em]">
                Consultar mi
                <br />
                <span className="text-brass">inscripción</span>
              </h2>
              <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-muted sm:text-base">
                Ingresá tu DNI o tu correo para ver el estado de tu inscripción.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={100}>
              <div className="rounded-2xl border border-line bg-carbon p-5 sm:p-7">
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div>
                    <label
                      htmlFor="consulta-dni-email"
                      className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.16em] text-muted"
                    >
                      DNI o correo electrónico
                    </label>
                    <input
                      id="consulta-dni-email"
                      name="dniOrEmail"
                      type="text"
                      inputMode="text"
                      autoComplete="off"
                      value={query}
                      onChange={(e) => {
                        setQuery(e.target.value)
                        if (error) setError('')
                      }}
                      placeholder="Tu DNI o tu correo"
                      className="min-h-[52px] w-full rounded-lg border border-line bg-ink px-4 py-3 text-base text-bone placeholder:text-white/25 transition-colors focus:border-brass focus:outline-none focus:ring-1 focus:ring-brass/30 sm:text-sm"
                      aria-describedby={error ? 'consulta-error' : undefined}
                    />
                  </div>

                  {error && (
                    <p id="consulta-error" role="alert" className="text-sm text-[#e6a19c]">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-brass px-7 py-3.5 text-[11px] font-bold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-brass-soft disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                  >
                    {loading ? (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-ink/30 border-t-ink" />
                        Consultando...
                      </>
                    ) : (
                      <>
                        Consultar estado
                        <Icon name="arrow-right" className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </form>

                {searched && !result && !error && (
                  <div className="mt-5 rounded-xl border border-line bg-ink p-4 sm:p-5" role="status">
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-carbon text-muted">
                        <Icon name="search" className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-sm font-medium text-bone">No encontramos una inscripción</p>
                        <p className="mt-1 text-sm leading-relaxed text-muted">
                          No hay registros con los datos ingresados. Revisá el DNI o el correo y volvé a intentar.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {result && status && (
                  <div className={`mt-5 rounded-xl border ${status.border} ${status.bg} p-4 sm:p-5`} role="status" aria-live="polite">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div className="flex items-start gap-3">
                        <span className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border ${status.border} bg-ink ${status.tone}`}>
                          <Icon name={status.icon} className="h-5 w-5" />
                        </span>
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">Estado de inscripción</p>
                          <p className={`mt-1 font-display text-2xl uppercase leading-none tracking-[0.02em] ${status.tone}`}>
                            {status.label}
                          </p>
                        </div>
                      </div>
                      <span className={`inline-flex w-fit items-center rounded-full border ${status.border} px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] ${status.tone}`}>
                        {status.label}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-bone/80">{status.description}</p>

                    <dl className="mt-4 grid grid-cols-1 gap-3 border-t border-line/80 pt-4 text-sm min-[360px]:grid-cols-3">
                      <div>
                        <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">Nombre</dt>
                        <dd className="mt-1 text-bone/85">{result.name}</dd>
                      </div>
                      <div>
                        <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">Registrada</dt>
                        <dd className="mt-1 text-bone/85">{formatDate(result.registeredAt)}</dd>
                      </div>
                      <div>
                        <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">Nº de registro</dt>
                        <dd className="mt-1 font-mono text-brass">{result.reference}</dd>
                      </div>
                    </dl>
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
