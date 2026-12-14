import { EVENT } from '../../lib/event'
import Icon, { type IconName } from '../ui/Icon'
import Reveal from '../ui/Reveal'
import SectionLabel from '../ui/SectionLabel'

const channels: {
  icon: IconName
  label: string
  value: string
  href: string
  external: boolean
}[] = [
  {
    icon: 'instagram',
    label: 'Instagram',
    value: EVENT.instagramHandle,
    href: EVENT.instagram,
    external: true,
  },
  {
    icon: 'whatsapp',
    label: 'WhatsApp',
    value: EVENT.whatsappLabel,
    href: `https://wa.me/${EVENT.whatsapp}`,
    external: true,
  },
  {
    icon: 'mail',
    label: 'Email',
    value: EVENT.email,
    href: `mailto:${EVENT.email}`,
    external: false,
  },
]

export default function Contact() {
  return (
    <section id="contacto" className="scroll-mt-20 bg-ink py-14 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionLabel index="04">Contacto</SectionLabel>
              <h2 className="mt-6 font-display text-[clamp(2.6rem,7vw,4.4rem)] uppercase leading-[0.92] tracking-[0.01em]">
                Hablemos<span className="text-brass">.</span>
              </h2>
              <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-muted sm:text-base">
                ¿Dudas o consultas? Escribinos y te respondemos.
              </p>
            </Reveal>

            <Reveal delay={120}>
              <a
                href={`https://wa.me/${EVENT.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-brass px-7 py-3.5 text-[11px] font-bold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-brass-soft"
              >
                Escribir por WhatsApp
                <Icon name="arrow-up-right" className="h-4 w-4" />
              </a>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={100}>
              <ul className="border-t border-line">
                {channels.map((channel) => (
                  <li key={channel.label}>
                    <a
                      href={channel.href}
                      {...(channel.external
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : {})}
                      className="group flex items-center gap-4 border-b border-line py-4 transition-colors hover:bg-carbon/60 sm:gap-5 sm:px-3"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-carbon text-brass transition-colors group-hover:border-brass/40">
                        <Icon name={channel.icon} className="h-5 w-5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                          {channel.label}
                        </span>
                        <span className="mt-0.5 block truncate text-[15px] text-bone">
                          {channel.value}
                        </span>
                      </span>
                      <Icon
                        name="arrow-up-right"
                        className="h-4 w-4 shrink-0 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brass"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
