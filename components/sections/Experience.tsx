import { EVENT } from '../../lib/event'
import Icon, { type IconName } from '../ui/Icon'
import Reveal from '../ui/Reveal'
import SectionLabel from '../ui/SectionLabel'

const topics: {
  icon: IconName
  title: string
  text: string
  note?: string
}[] = [
  {
    icon: 'scissors',
    title: 'Actividades durante todo el día',
    text: 'Espacios para practicar, compartir y aprender entre colegas.',
  },
  {
    icon: 'users',
    title: 'Invitados especiales',
    text: 'Referentes del rubro que comparten su experiencia y trayectoria.',
    note: 'Próximamente se anuncian.',
  },
  {
    icon: 'sparkles',
    title: 'Sorteos y sorpresas',
    text: 'Premios y sorpresas para quienes sean parte de la jornada.',
  },
]

const tags = ['Capacitaciones', 'Intercambio', 'Networking', 'Motivación']

export default function Experience() {
  return (
    <section
      id="experiencia"
      className="scroll-mt-20 border-b border-line bg-carbon py-14 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionLabel index="02">La experiencia</SectionLabel>
              <h2 className="mt-6 font-display text-[clamp(2.6rem,7vw,4.4rem)] uppercase leading-[0.92] tracking-[0.01em]">
                Un día para <span className="text-brass">compartir</span>.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal delay={120}>
              <p className="text-[15px] leading-relaxed text-muted sm:text-base">
                {EVENT.experienceIntro}
              </p>
              <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-bone/55">
                {tags.map((tag, index) => (
                  <li key={tag} className="flex items-center gap-3">
                    {index > 0 && (
                      <span aria-hidden="true" className="h-1 w-1 rounded-full bg-brass" />
                    )}
                    {tag}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>

        <div className="mt-8 grid gap-3 sm:mt-10 sm:grid-cols-3 sm:gap-4">
          {topics.map((topic, index) => (
            <Reveal key={topic.title} delay={index * 90}>
              <article className="flex h-full flex-col rounded-2xl border border-line bg-ink p-5 transition-colors hover:border-brass/40 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-brass/30 bg-brass/5 text-brass">
                    <Icon name={topic.icon} className="h-5 w-5" />
                  </span>
                  <span className="font-display text-xl tracking-[0.1em] text-brass/80">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-2xl uppercase leading-none tracking-[0.02em] text-bone sm:text-[1.6rem]">
                  {topic.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {topic.text}
                </p>
                {topic.note && (
                  <p className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-brass/80">
                    {topic.note}
                  </p>
                )}
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mt-6 flex items-start gap-2.5 text-xs leading-relaxed text-muted">
          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brass" />
          La programación y los invitados se irán confirmando.
        </p>
      </div>
    </section>
  )
}
