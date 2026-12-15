import { EVENT } from '../../lib/event'
import Icon from '../ui/Icon'
import Reveal from '../ui/Reveal'
import SectionLabel from '../ui/SectionLabel'

const values = ['Comunidad', 'Aprendizaje', 'Crecimiento']

export default function About() {
  return (
    <section
      id="sobre"
      className="scroll-mt-20 border-b border-[#d8d2c6] bg-bone py-14 text-ink sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionLabel index="01" tone="light">Sobre el encuentro</SectionLabel>
              <h2 className="mt-6 font-display text-[clamp(2.6rem,7vw,4.4rem)] uppercase leading-[0.92] tracking-[0.01em]">
                La comunidad <span className="text-brass">nos une</span>.
              </h2>
            </Reveal>

            <Reveal delay={120}>
              <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-ink/70 sm:text-base">
                <p>{EVENT.about1}</p>
                <p>{EVENT.about2}</p>
              </div>

              <ul className="mt-7 flex flex-wrap gap-2">
                {values.map((value) => (
                  <li
                    key={value}
                    className="rounded-full border border-[#d8d2c6] bg-white px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/70"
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
                  <div className="relative aspect-[4/5] sm:aspect-[4/4.5]">
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-[radial-gradient(70%_55%_at_50%_28%,rgba(201,164,92,0.18),transparent_68%)]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brass/60 to-transparent"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-8 top-1/2 h-px -translate-y-1/2 bg-white/[0.05]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute left-1/2 top-10 h-[calc(100%-5rem)] w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-white/[0.06] to-transparent"
                    />

                    <div className="relative flex h-full flex-col p-6 sm:p-8">
                      <div className="flex items-center justify-between gap-4">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-bone/45">
                          Jornada de Barbería
                        </p>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-brass/70">
                          01
                        </p>
                      </div>

                      <div className="flex flex-1 flex-col items-center justify-center py-8 text-center">
                        <div
                          aria-hidden="true"
                          className="mb-6 flex items-center gap-3 text-brass/60"
                        >
                          <span className="h-px w-8 bg-brass/35" />
                          <Icon name="scissors" className="h-4 w-4" />
                          <span className="h-px w-8 bg-brass/35" />
                        </div>

                        <p className="font-display text-[clamp(3rem,12vw,4.8rem)] uppercase leading-[0.84] tracking-[0.01em] text-bone sm:text-[clamp(3.2rem,7vw,4.8rem)]">
                          <span className="block">La comunidad</span>
                          <span className="block text-brass">nos une.</span>
                        </p>

                        <p className="mt-6 max-w-[16rem] text-[12px] leading-relaxed tracking-[0.04em] text-bone/55 sm:text-[13px]">
                          Un encuentro para compartir, aprender y crecer entre barberos.
                        </p>
                      </div>

                      <div>
                        <div
                          aria-hidden="true"
                          className="mb-5 flex items-center gap-3"
                        >
                          <span className="h-px flex-1 bg-white/[0.07]" />
                          <span className="h-1.5 w-1.5 rounded-full border border-brass/50" />
                          <span className="h-px flex-1 bg-white/[0.07]" />
                        </div>

                        <ul className="flex items-center justify-center gap-x-4 gap-y-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-bone/60 sm:gap-x-5">
                          {values.map((value, index) => (
                            <li key={value} className="flex items-center gap-4 sm:gap-5">
                              <span className={index === 1 ? 'text-brass/85' : undefined}>
                                {value}
                              </span>
                              {index < values.length - 1 ? (
                                <span
                                  aria-hidden="true"
                                  className="h-1 w-1 rounded-full bg-brass/45"
                                />
                              ) : null}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                  <figcaption className="flex items-center justify-between gap-3 border-t border-line px-4 py-3">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                      Comunidad · Oficio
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
