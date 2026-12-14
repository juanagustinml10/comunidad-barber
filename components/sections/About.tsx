import { EVENT } from '../../lib/event'
import Icon from '../ui/Icon'
import Reveal from '../ui/Reveal'
import SectionLabel from '../ui/SectionLabel'

const values = ['Comunidad', 'Aprendizaje', 'Crecimiento']

export default function About() {
  return (
    <section
      id="sobre"
      className="scroll-mt-20 border-b border-line bg-ink py-14 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionLabel index="01">Sobre el encuentro</SectionLabel>
              <h2 className="mt-6 font-display text-[clamp(2.6rem,7vw,4.4rem)] uppercase leading-[0.92] tracking-[0.01em]">
                Nos une <span className="text-brass">el oficio</span>.
              </h2>
            </Reveal>

            <Reveal delay={120}>
              <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-muted sm:text-base">
                <p>{EVENT.about1}</p>
                <p>{EVENT.about2}</p>
              </div>

              <ul className="mt-7 flex flex-wrap gap-2">
                {values.map((value) => (
                  <li
                    key={value}
                    className="rounded-full border border-line bg-carbon px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-bone/80"
                  >
                    {value}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={100}>
              <figure className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -bottom-2 -right-2 left-5 top-5 rounded-2xl border border-brass/20 sm:-bottom-3 sm:-right-3"
                />
                <div className="relative overflow-hidden rounded-2xl border border-line bg-carbon">
                  <div className="relative">
                    <img
                      src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=900&h=675&q=75"
                      alt="Interior de una barber?a con sill?n de cuero"
                      loading="lazy"
                      decoding="async"
                      width={900}
                      height={675}
                      className="aspect-[4/3] w-full object-cover saturate-[0.7] brightness-[0.82]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-ink/10"
                    />
                  </div>
                  <figcaption className="flex items-center justify-between gap-3 border-t border-line px-4 py-3">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                      El espacio ? El oficio
                    </span>
                    <Icon name="scissors" className="h-4 w-4 text-brass" />
                  </figcaption>
                </div>
              </figure>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
