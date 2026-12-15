'use client'

import { useEffect, useState } from 'react'
import Icon from '../ui/Icon'
import { EVENT } from '../../lib/event'

const links = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#sobre', label: 'El encuentro' },
  { href: '#experiencia', label: 'La experiencia' },
  { href: '#consulta', label: 'Mi inscripción' },
  { href: '#contacto', label: 'Contacto' },
]

export default function SiteHeader() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:h-[72px] sm:gap-6 sm:px-6 lg:px-8">
        <a
          href="#inicio"
          aria-label={`${EVENT.shortName} — Inicio`}
          className="group flex min-h-[44px] shrink-0 items-center gap-2.5"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-brass/40 bg-brass/5 text-brass transition-colors group-hover:border-brass/80">
            <Icon name="scissors" className="h-4 w-4" />
          </span>
          <span className="hidden font-display text-lg uppercase leading-none tracking-[0.12em] text-bone sm:block sm:text-xl">
            {EVENT.shortName}
          </span>
        </a>

        <nav aria-label="Secciones" className="hidden items-center gap-8 lg:flex">
          {links.slice(1).map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex min-h-[44px] items-center text-[11px] font-semibold uppercase tracking-[0.18em] text-muted transition-colors hover:text-bone"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href="#inscripciones"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-bone px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-brass sm:px-5 sm:text-[11px]"
          >
            Inscribirme
            <Icon name="arrow-right" className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setOpen((value) => !value)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-bone transition-colors hover:border-bone/40 lg:hidden"
          >
            <Icon name={open ? 'close' : 'menu'} className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div
        id="menu-movil"
        hidden={!open}
        className="border-t border-line bg-ink lg:hidden"
      >
        <nav
          aria-label="Secciones"
          className="mx-auto max-w-6xl px-4 py-2 sm:px-6"
        >
          <ul className="divide-y divide-line">
            {links.map((link, index) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-[52px] items-center justify-between gap-4 py-3"
                >
                  <span className="flex items-center gap-3">
                    <span className="text-[11px] font-semibold tabular-nums text-brass/70">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="text-sm font-medium text-bone">
                      {link.label}
                    </span>
                  </span>
                  <Icon name="arrow-up-right" className="h-4 w-4 text-muted" />
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#inscripciones"
            onClick={() => setOpen(false)}
            className="mb-3 mt-3 flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-brass px-6 text-[11px] font-bold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-brass-soft"
          >
            Quiero inscribirme
            <Icon name="arrow-right" className="h-4 w-4" />
          </a>
        </nav>
      </div>
    </header>
  )
}
