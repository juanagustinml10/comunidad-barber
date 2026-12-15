import { EVENT } from '../../lib/event'
import { API_URL } from '../../lib/api'
import Icon from '../ui/Icon'

const links = [
  { href: '#sobre', label: 'El encuentro' },
  { href: '#experiencia', label: 'La experiencia' },
  { href: '#inscripciones', label: 'Inscripciones' },
  { href: '#consulta', label: 'Consultar mi inscripción' },
  { href: '#contacto', label: 'Contacto' },
]

const socials = [
  { href: EVENT.instagram, label: 'Instagram' },
  { href: `https://wa.me/${EVENT.whatsapp}`, label: 'WhatsApp' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-line bg-ink">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-14 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:justify-between sm:gap-10">
          <div className="max-w-sm">
            <a href="#inicio" className="flex min-h-[44px] items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-brass/40 bg-brass/5 text-brass">
                <Icon name="scissors" className="h-4 w-4" />
              </span>
              <span className="font-display text-xl uppercase leading-none tracking-[0.12em] text-bone">
                {EVENT.shortName}
              </span>
            </a>
            <p className="mt-3 hidden text-sm leading-relaxed text-muted sm:mt-4 sm:block">
              Comunidad, aprendizaje y pasión por la barbería. Un encuentro para
              compartir el oficio.
            </p>
            <p className="mt-3 text-xs leading-relaxed text-muted/80">
              {EVENT.location} · Organiza {EVENT.organizer}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:flex sm:gap-16">
            <nav aria-label="Accesos rápidos">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-muted">
                Secciones
              </h2>
              <ul className="mt-3 space-y-0.5 sm:mt-4 sm:space-y-2.5">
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
              <ul className="mt-3 space-y-0.5 sm:mt-4 sm:space-y-2.5">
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

        <div className="mt-8 flex flex-col gap-4 border-t border-line pt-5 text-xs text-muted sm:mt-12 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:pt-6">
          <p>
            © {year} {EVENT.shortName}. Todos los derechos reservados.
          </p>
          <a
            href={`${API_URL}/admin`}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-brass/40 bg-brass/5 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-brass transition-colors hover:border-brass hover:bg-brass hover:text-ink sm:-my-3 sm:w-auto"
          >
            Acceso organizadores
            <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
