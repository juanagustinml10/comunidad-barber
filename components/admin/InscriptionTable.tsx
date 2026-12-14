'use client'

import { useMemo, useState } from 'react'
import type { Inscription } from './types'
import { EXPERIENCE_LABELS, STATUS_LABELS } from './types'
import Icon from '../ui/Icon'

type Props = {
  inscriptions: Inscription[]
  cancelledCount: number
  onRefresh: () => void | Promise<void>
}

type StatusFilter = 'ALL' | 'PENDING' | 'CONFIRMED' | 'REJECTED' | 'CANCELLED'

const statusStyles: Record<string, string> = {
  CONFIRMED: 'border-emerald-400/30 bg-emerald-400/5 text-emerald-300',
  PENDING: 'border-amber-300/30 bg-amber-300/5 text-amber-200',
  REJECTED: 'border-[#a85450]/40 bg-[#a85450]/5 text-[#e6a19c]',
  CANCELLED: 'border-[#a85450]/40 bg-[#a85450]/5 text-[#e6a19c]',
}

function formatDate(value: string) {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '—'
  return date.toLocaleString('es-AR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function escapeCsv(value: string | number | null) {
  const text = value === null || value === undefined ? '' : String(value)
  return `"${text.replace(/"/g, '""')}"`
}

export default function InscriptionTable({
  inscriptions,
  cancelledCount,
  onRefresh,
}: Props) {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('ALL')
  const [selected, setSelected] = useState<Inscription | null>(null)
  const [busyId, setBusyId] = useState<string | null>(null)
  const [error, setError] = useState('')

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase()

    return inscriptions.filter((item) => {
      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.dni.includes(query) ||
        item.email.toLowerCase().includes(query)
      const matchesStatus =
        statusFilter === 'ALL' || item.status === statusFilter

      return matchesSearch && matchesStatus
    })
  }, [inscriptions, search, statusFilter])

  const updateStatus = async (id: string, nextStatus: string) => {
    if (nextStatus === 'CANCELLED') {
      const confirmed = window.confirm(
        '¿Cancelar esta inscripción? El participante quedará como cancelado.'
      )
      if (!confirmed) return
    }

    setBusyId(id)
    setError('')

    try {
      const response = await fetch(`/api/inscripcion/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus }),
      })
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'No se pudo actualizar el estado')
      }

      await onRefresh()
    } catch (error) {
      setError(
        error instanceof Error ? error.message : 'No se pudo actualizar el estado'
      )
    } finally {
      setBusyId(null)
    }
  }

  const removeInscription = async (inscription: Inscription) => {
    const confirmed = window.confirm(
      `¿Eliminar definitivamente la inscripción de ${inscription.name}? Esta acción no se puede deshacer.`
    )
    if (!confirmed) return

    setBusyId(inscription.id)
    setError('')

    try {
      const response = await fetch(`/api/inscripcion/${inscription.id}`, {
        method: 'DELETE',
      })
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'No se pudo eliminar la inscripción')
      }

      if (selected?.id === inscription.id) setSelected(null)
      await onRefresh()
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : 'No se pudo eliminar la inscripción'
      )
    } finally {
      setBusyId(null)
    }
  }

  const exportCsv = () => {
    const header = [
      'Nombre y apellido',
      'DNI',
      'Edad',
      'WhatsApp',
      'Email',
      'Ciudad',
      'Barbería',
      'Experiencia',
      'Estado',
      'Fecha de inscripción',
    ]

    const rows = filtered.map((item) => [
      item.name,
      item.dni,
      item.age,
      item.whatsapp,
      item.email,
      item.city,
      item.barberShopName || '',
      EXPERIENCE_LABELS[item.experienceLevel] || item.experienceLevel,
      STATUS_LABELS[item.status] || item.status,
      formatDate(item.registeredAt),
    ])

    const csv =
      '\uFEFF' +
      [header, ...rows]
        .map((row) => row.map(escapeCsv).join(','))
        .join('\r\n')

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `inscripciones-jornada-${new Date()
      .toISOString()
      .slice(0, 10)}.csv`
    document.body.appendChild(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(url)
  }

  const statusSelectClass = (status: string) =>
    `min-h-[40px] rounded-full border px-3 py-1.5 text-[12px] font-semibold transition-colors focus:outline-none focus:ring-1 focus:ring-brass/40 disabled:opacity-50 ${
      statusStyles[status] || 'border-line bg-ink text-muted'
    }`

  return (
    <section className="overflow-hidden rounded-2xl border border-line bg-carbon">
      <div className="border-b border-line p-4 sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <label htmlFor="search-inscriptions" className="sr-only">
              Buscar inscripciones
            </label>
            <Icon
              name="search"
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
            />
            <input
              id="search-inscriptions"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Buscar por nombre, DNI o email…"
              className="min-h-[48px] w-full rounded-lg border border-line bg-ink pl-11 pr-4 py-2.5 text-base text-bone placeholder:text-white/25 transition-colors focus:border-brass focus:outline-none focus:ring-1 focus:ring-brass/30 sm:text-sm"
            />
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row">
            <label htmlFor="filter-status" className="sr-only">
              Filtrar por estado
            </label>
            <select
              id="filter-status"
              value={statusFilter}
              onChange={(event) =>
                setStatusFilter(event.target.value as StatusFilter)
              }
              className="min-h-[48px] w-full rounded-lg border border-line bg-ink px-4 py-2.5 text-base text-bone transition-colors focus:border-brass focus:outline-none focus:ring-1 focus:ring-brass/30 sm:w-auto sm:text-sm"
            >
              <option value="ALL">Todos los estados</option>
              <option value="PENDING">Pendientes</option>
              <option value="CONFIRMED">Confirmadas</option>
              <option value="REJECTED">Rechazadas</option>
              <option value="CANCELLED">Canceladas ({cancelledCount})</option>
            </select>

            <button
              onClick={exportCsv}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-brass/40 px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-brass transition-colors hover:bg-brass hover:text-ink sm:w-auto"
            >
              <Icon name="download" className="h-4 w-4" />
              Exportar CSV
            </button>
          </div>
        </div>

        {error && (
          <p role="alert" className="mt-3 text-sm text-[#e6a19c]">
            {error}
          </p>
        )}

        <p className="mt-3 text-[11px] uppercase tracking-[0.14em] text-muted">
          Mostrando {filtered.length} de {inscriptions.length} inscriptos
        </p>
      </div>

      {/* Tabla (escritorio) */}
      <div className="hidden overflow-x-auto lg:block">
        <table className="w-full min-w-[880px] text-left">
          <thead>
            <tr className="border-b border-line bg-ink/60">
              {[
                'Participante',
                'DNI',
                'WhatsApp',
                'Ciudad',
                'Inscripción',
                'Estado',
                'Acciones',
              ].map((heading) => (
                <th
                  key={heading}
                  className={`px-4 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted ${
                    heading === 'Acciones' ? 'text-right' : ''
                  }`}
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((inscription) => (
              <tr
                key={inscription.id}
                className="border-b border-line/70 transition-colors last:border-0 hover:bg-graphite"
              >
                <td className="px-4 py-3.5">
                  <p className="text-sm font-medium text-bone">
                    {inscription.name}
                  </p>
                  <p className="mt-0.5 break-all text-[11px] text-muted">
                    {inscription.email}
                  </p>
                </td>
                <td className="whitespace-nowrap px-4 py-3.5 text-sm text-bone/70">
                  {inscription.dni}
                </td>
                <td className="whitespace-nowrap px-4 py-3.5 text-sm">
                  <a
                    href={`https://wa.me/${inscription.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center text-bone/70 transition-colors hover:text-brass"
                  >
                    {inscription.whatsapp}
                  </a>
                </td>
                <td className="px-4 py-3.5 text-sm text-bone/70">
                  {inscription.city}
                </td>
                <td className="whitespace-nowrap px-4 py-3.5 text-xs text-muted">
                  {formatDate(inscription.registeredAt)}
                </td>
                <td className="px-4 py-3.5">
                  <select
                    value={inscription.status}
                    onChange={(event) =>
                      updateStatus(inscription.id, event.target.value)
                    }
                    disabled={busyId === inscription.id}
                    aria-label={`Estado de ${inscription.name}`}
                    className={statusSelectClass(inscription.status)}
                  >
                    <option value="PENDING">Pendiente</option>
                    <option value="CONFIRMED">Confirmada</option>
                    <option value="REJECTED">Rechazada</option>
                    <option value="CANCELLED">Cancelada</option>
                  </select>
                </td>
                <td className="px-4 py-3.5">
                  <div className="flex items-center justify-end gap-1.5">
                    <button
                      onClick={() => setSelected(inscription)}
                      className="inline-flex min-h-[40px] items-center rounded-full border border-line px-3.5 text-[11px] font-semibold text-bone/80 transition-colors hover:border-bone/40 hover:text-bone"
                    >
                      Ver
                    </button>
                    <button
                      onClick={() => removeInscription(inscription)}
                      disabled={busyId === inscription.id}
                      aria-label={`Eliminar inscripción de ${inscription.name}`}
                      className="inline-flex min-h-[40px] items-center rounded-full border border-[#a85450]/40 px-3.5 text-[11px] font-semibold text-[#e6a19c] transition-colors hover:bg-[#a85450] hover:text-white disabled:opacity-50"
                    >
                      Eliminar
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {filtered.length === 0 && (
              <tr>
                <td colSpan={7} className="px-6 py-16 text-center">
                  <EmptyState hasInscriptions={inscriptions.length > 0} />
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Listado (móvil y tablet) */}
      <ul className="divide-y divide-line lg:hidden">
        {filtered.map((inscription) => (
          <li key={inscription.id} className="p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-sm font-medium text-bone">
                  {inscription.name}
                </p>
                <p className="mt-0.5 break-all text-[11px] text-muted">
                  {inscription.email}
                </p>
              </div>
              <select
                value={inscription.status}
                onChange={(event) =>
                  updateStatus(inscription.id, event.target.value)
                }
                disabled={busyId === inscription.id}
                aria-label={`Estado de ${inscription.name}`}
                className={`${statusSelectClass(inscription.status)} shrink-0`}
              >
                <option value="PENDING">Pendiente</option>
                <option value="CONFIRMED">Confirmada</option>
                <option value="REJECTED">Rechazada</option>
                <option value="CANCELLED">Cancelada</option>
              </select>
            </div>

            <dl className="mt-3 grid grid-cols-1 gap-x-4 gap-y-2 text-[13px] min-[360px]:grid-cols-2">
              <div>
                <dt className="text-muted">DNI</dt>
                <dd className="text-bone/75">{inscription.dni}</dd>
              </div>
              <div>
                <dt className="text-muted">Ciudad</dt>
                <dd className="text-bone/75">{inscription.city}</dd>
              </div>
              <div>
                <dt className="text-muted">WhatsApp</dt>
                <dd>
                  <a
                    href={`https://wa.me/${inscription.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center text-bone/75 transition-colors hover:text-brass"
                  >
                    {inscription.whatsapp}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-muted">Inscripción</dt>
                <dd className="text-bone/75">
                  {formatDate(inscription.registeredAt)}
                </dd>
              </div>
            </dl>

            <div className="mt-3 flex gap-2">
              <button
                onClick={() => setSelected(inscription)}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-full border border-line text-[11px] font-semibold text-bone/80 transition-colors hover:border-bone/40 hover:text-bone"
              >
                Ver detalle
              </button>
              <button
                onClick={() => removeInscription(inscription)}
                disabled={busyId === inscription.id}
                aria-label={`Eliminar inscripción de ${inscription.name}`}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-full border border-[#a85450]/40 text-[11px] font-semibold text-[#e6a19c] transition-colors hover:bg-[#a85450] hover:text-white disabled:opacity-50"
              >
                Eliminar
              </button>
            </div>
          </li>
        ))}

        {filtered.length === 0 && (
          <li className="px-6 py-16 text-center">
            <EmptyState hasInscriptions={inscriptions.length > 0} />
          </li>
        )}
      </ul>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Detalle de ${selected.name}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-line bg-carbon"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-line p-5 sm:p-6">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brass">
                  Detalle del inscripto
                </p>
                <h2 className="mt-2 font-display text-3xl uppercase leading-none tracking-[0.02em] text-bone">
                  {selected.name}
                </h2>
                <p className="mt-2 text-xs text-muted">
                  Inscripto el {formatDate(selected.registeredAt)}
                </p>
              </div>
              <button
                onClick={() => setSelected(null)}
                aria-label="Cerrar detalle"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-bone/40 hover:text-bone"
              >
                <Icon name="close" className="h-4 w-4" />
              </button>
            </div>

            <dl className="grid grid-cols-1 gap-x-6 gap-y-4 p-5 text-sm sm:grid-cols-2 sm:p-6">
              {[
                ['DNI', selected.dni],
                ['Edad', `${selected.age} años`],
                ['WhatsApp', selected.whatsapp],
                ['Email', selected.email],
                ['Ciudad', selected.city],
                ['Barbería', selected.barberShopName || 'No informó'],
                [
                  'Experiencia',
                  EXPERIENCE_LABELS[selected.experienceLevel] ||
                    selected.experienceLevel,
                ],
                ['Estado', STATUS_LABELS[selected.status] || selected.status],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                    {label}
                  </dt>
                  <dd className="mt-1 break-words text-bone/85">{value}</dd>
                </div>
              ))}
            </dl>

            <div className="flex flex-col gap-2.5 border-t border-line p-5 sm:flex-row sm:p-6">
              <a
                href={`https://wa.me/${selected.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full border border-brass/40 px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-brass transition-colors hover:bg-brass hover:text-ink"
              >
                <Icon name="whatsapp" className="h-4 w-4" />
                WhatsApp
              </a>
              <button
                onClick={() => removeInscription(selected)}
                className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#a85450] px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#8f433f]"
              >
                Eliminar inscripción
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

function EmptyState({ hasInscriptions }: { hasInscriptions: boolean }) {
  return (
    <div className="flex flex-col items-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-line bg-ink text-muted">
        <Icon name="users" className="h-5 w-5" />
      </span>
      <p className="mt-4 text-sm font-medium text-bone/80">
        {hasInscriptions
          ? 'No hay inscripciones que coincidan con la búsqueda.'
          : 'Todavía no hay inscripciones registradas.'}
      </p>
      <p className="mt-1 text-xs text-muted">
        {hasInscriptions
          ? 'Probá con otro nombre, DNI o estado.'
          : 'Las nuevas inscripciones van a aparecer acá.'}
      </p>
    </div>
  )
}
