import { EVENT } from '../../lib/event'
import Icon from '../ui/Icon'

const links = [
  { href: '#sobre', label: 'El encuentro' },
  { href: '#experiencia', label: 'La experiencia' },
  { href: '#inscripciones', label: 'Inscripciones' },
  { href: '#contacto', label: 'Contacto' },
]

const socials = [
  { href: EVENT.instagram, label: 'Instagram' },
  { href: `https://wa.me/${EVENT.whatsapp}`, label: 'WhatsApp' },
  { href: `mailto:${EVENT.email}`, label: 'Email' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-line bg-ink">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="flex flex-col gap-10 sm:flex-row sm:justify-between">
          <div className="max-w-sm">
            <a href="#inicio" className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-brass/40 bg-brass/5 text-brass">
                <Icon name="scissors" className="h-4 w-4" />
              </span>
              <span className="font-display text-xl uppercase leading-none tracking-[0.12em] text-bone">
                {EVENT.shortName}
              </span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Comunidad, aprendizaje y pasión por la barbería. Un encuentro para
              compartir el oficio.
            </p>
          </div>

          <div className="flex flex-col gap-8 sm:flex-row sm:gap-16">
            <nav aria-label="Accesos rápidos">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-muted">
                Secciones
              </h2>
              <ul className="mt-4 space-y-2.5">
                {links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="inline-flex min-h-[44px] items-center text-sm text-bone/75 transition-colors hover:text-brass"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-muted">
                Seguinos
              </h2>
              <ul className="mt-4 space-y-2.5">
                {socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center text-sm text-bone/75 transition-colors hover:text-brass"
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {EVENT.shortName}. Todos los derechos reservados.
          </p>
          <a
            href="/admin"
            className="inline-flex min-h-[44px] items-center transition-colors hover:text-bone sm:-my-3"
          >
            Acceso organizadores
          </a>
        </div>
      </div>
    </footer>
  )
}
