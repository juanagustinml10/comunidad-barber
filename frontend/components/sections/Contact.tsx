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
]

export default function Contact() {
  return (
    <section id="contacto" className="scroll-mt-20 border-b border-[#d8d2c6] bg-bone py-14 text-ink sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionLabel index="05" tone="light">Contacto</SectionLabel>
              <h2 className="mt-6 font-display text-[clamp(2.6rem,7vw,4.4rem)] uppercase leading-[0.92] tracking-[0.01em]">
                Hablemos<span className="text-brass">.</span>
              </h2>
              <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-ink/70 sm:text-base">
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
              <ul className="border-t border-[#d8d2c6]">
                {channels.map((channel) => (
                  <li key={channel.label}>
                    <a
                      href={channel.href}
                      {...(channel.external
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : {})}
                      className="group flex items-center gap-4 border-b border-[#d8d2c6] py-4 transition-colors hover:bg-ink/[0.03] sm:gap-5 sm:px-3"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#d8d2c6] bg-white text-[#8a6a2f] transition-colors group-hover:border-brass/40">
                        <Icon name={channel.icon} className="h-5 w-5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/55">
                          {channel.label}
                        </span>
                        <span className="mt-0.5 block truncate text-[15px] text-ink">
                          {channel.value}
                        </span>
                      </span>
                      <Icon
                        name="arrow-up-right"
                        className="h-4 w-4 shrink-0 text-ink/40 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brass"
                      />
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="flex items-center gap-3 rounded-xl border border-[#d8d2c6] bg-white/50 px-4 py-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#d8d2c6] bg-white text-[#8a6a2f]">
                    <Icon name="users" className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/55">
                      Organiza
                    </span>
                    <span className="mt-0.5 block truncate text-sm text-ink">
                      {EVENT.organizer}
                    </span>
                  </span>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-[#d8d2c6] bg-white/50 px-4 py-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#d8d2c6] bg-white text-[#8a6a2f]">
                    <Icon name="pin" className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/55">
                      Localidad
                    </span>
                    <span className="mt-0.5 block truncate text-sm text-ink">
                      {EVENT.location}
                    </span>
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
