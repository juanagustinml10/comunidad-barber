import { EVENT } from '../../lib/event'
import Icon from '../ui/Icon'

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative isolate overflow-hidden bg-ink pt-16 sm:pt-[72px]"
    >
      {/* Mobile background accents (no images) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 lg:hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(90%_50%_at_15%_10%,rgba(201,164,92,0.16),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(55%_40%_at_85%_75%,rgba(201,164,92,0.08),transparent_70%)]" />
        <div className="absolute inset-0 opacity-[0.045] [background-image:linear-gradient(rgba(244,241,234,1)_1px,transparent_1px),linear-gradient(90deg,rgba(244,241,234,1)_1px,transparent_1px)] [background-size:40px_40px]" />
        <div className="absolute left-4 top-[5.5rem] bottom-[6.5rem] w-px bg-gradient-to-b from-brass/35 via-white/[0.06] to-transparent sm:left-6" />
      </div>

      {/* Desktop background accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 hidden bg-[radial-gradient(70%_55%_at_78%_8%,rgba(201,164,92,0.13),transparent_65%)] lg:block"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative flex min-h-[calc(100svh-4rem)] flex-col justify-between pb-[calc(1.25rem+env(safe-area-inset-bottom))] pt-7 sm:min-h-[calc(100svh-4.5rem)] sm:pb-[calc(1.75rem+env(safe-area-inset-bottom))] sm:pt-10 lg:min-h-[calc(100svh-72px)] lg:grid lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-6 lg:pb-16">
          <div className="flex flex-1 flex-col justify-center lg:col-span-6 lg:block">
            <div className="flex flex-wrap items-center gap-2">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-bone/80 sm:px-3.5 sm:py-2 sm:text-[11px] lg:border-white/15 lg:bg-white/[0.04] lg:px-3.5 lg:py-2 lg:text-[11px]">
                <span className="h-1.5 w-1.5 rounded-full bg-brass" />
                {EVENT.kicker}
              </p>
              <p className="inline-flex items-center rounded-full border border-brass/30 bg-brass/[0.07] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-brass sm:px-3.5 sm:py-2 sm:text-[11px] lg:px-3.5 lg:py-2 lg:text-[11px]">
                {EVENT.status}
              </p>
            </div>

            <div className="mt-8 sm:mt-10 lg:mt-7">
              <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-brass/85 sm:text-[11px] lg:hidden">
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-brass/25 bg-brass/[0.06] text-brass">
                  <Icon name="scissors" className="h-3.5 w-3.5" />
                </span>
                <span aria-hidden="true" className="h-px w-6 bg-brass/40" />
                El oficio se comparte
              </p>

              <h1 className="mt-5 font-display text-[clamp(3.5rem,17.8vw,5.6rem)] uppercase leading-[0.81] tracking-[0.01em] text-bone min-[390px]:text-[clamp(3.9rem,17.2vw,5.8rem)] sm:mt-6 sm:text-[clamp(4rem,12vw,6rem)] lg:mt-0 lg:text-[clamp(4.2rem,7vw,6.8rem)]">
                <span className="sr-only">{EVENT.shortName}: </span>
                <span className="block">{EVENT.headline[0]}</span>
                <span className="block">{EVENT.headline[1]}</span>
                <span className="block text-brass">{EVENT.headline[2]}</span>
              </h1>
            </div>

            <div className="mt-6 sm:mt-7 lg:mt-6">
              <div
                aria-hidden="true"
                className="mb-5 flex items-center gap-3 lg:hidden"
              >
                <span className="h-px w-10 bg-brass/45" />
                <span className="h-1 w-1 rounded-full bg-brass/60" />
                <span className="h-px flex-1 max-w-[7rem] bg-white/10" />
              </div>

              <p className="max-w-[20rem] text-[15px] leading-[1.75] text-bone/72 min-[390px]:max-w-[22rem] sm:max-w-md sm:text-base lg:max-w-md lg:leading-relaxed lg:text-bone/65">
                {EVENT.description}
              </p>
            </div>

            <div className="mt-8 sm:mt-9 lg:mt-8">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#inscripciones"
                  className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-brass px-7 py-3.5 text-[11px] font-bold uppercase tracking-[0.16em] text-ink shadow-[0_10px_30px_rgba(201,164,92,0.18)] transition-colors hover:bg-brass-soft active:bg-brass-soft sm:w-auto lg:shadow-none"
                >
                  Quiero inscribirme
                  <Icon name="arrow-right" className="h-4 w-4" />
                </a>
                <a
                  href="#sobre"
                  className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.02] px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-bone/78 transition-colors hover:border-white/30 hover:bg-white/[0.05] hover:text-bone active:bg-white/[0.05] sm:min-h-[52px] sm:w-auto lg:min-h-[52px] lg:w-auto lg:justify-center lg:border-white/20 lg:bg-transparent lg:px-7 lg:py-3.5 lg:font-bold lg:text-bone lg:hover:border-white/50 lg:hover:bg-white/5"
                >
                  Conocer el encuentro
                  <Icon
                    name="arrow-right"
                    className="h-4 w-4 text-bone/50 transition-transform group-hover:translate-x-0.5 group-hover:text-bone/80 lg:hidden"
                  />
                </a>
              </div>
            </div>

            <p className="mt-6 hidden flex-wrap items-center gap-x-3 gap-y-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted sm:mt-9 lg:mt-9 lg:flex">
              <span className="inline-flex items-center gap-2 text-bone/70">
                <span className="h-1.5 w-1.5 rounded-full bg-brass" />
                Inscripciones abiertas
              </span>
              <span aria-hidden="true" className="hidden h-3 w-px bg-line min-[390px]:block" />
              <span>Comunidad</span>
              <span aria-hidden="true" className="h-3 w-px bg-line" />
              <span>Aprendizaje</span>
              <span aria-hidden="true" className="h-3 w-px bg-line" />
              <span>Sorteos</span>
            </p>
          </div>

          <div className="mt-8 border-t border-white/10 pt-4 sm:mt-10 lg:hidden">
            <div className="flex items-center justify-between gap-4">
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                <span className="inline-flex items-center gap-2 text-bone/75">
                  <span className="h-1.5 w-1.5 rounded-full bg-brass" />
                  Inscripciones abiertas
                </span>
                <span aria-hidden="true" className="hidden h-3 w-px bg-line min-[390px]:block" />
                <span>Comunidad</span>
                <span aria-hidden="true" className="h-3 w-px bg-line" />
                <span>Aprendizaje</span>
                <span aria-hidden="true" className="h-3 w-px bg-line" />
                <span>Sorteos</span>
              </p>
              <span
                aria-hidden="true"
                className="hidden shrink-0 font-display text-sm uppercase tracking-[0.18em] text-brass/35 min-[360px]:block"
              >
                JB
              </span>
            </div>
          </div>

          <div className="hidden lg:col-span-6 lg:block">
            <div className="relative mx-auto w-full max-w-[420px] lg:mr-0 lg:max-w-none">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-2 sm:-inset-3"
              >
                <span className="absolute left-0 top-0 h-5 w-5 border-l border-t border-brass/50" />
                <span className="absolute right-0 top-0 h-5 w-5 border-r border-t border-brass/50" />
                <span className="absolute bottom-0 left-0 h-5 w-5 border-b border-l border-brass/50" />
                <span className="absolute bottom-0 right-0 h-5 w-5 border-b border-r border-brass/50" />
              </div>

              <div className="relative overflow-hidden rounded-2xl border border-line bg-carbon">
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brass/70 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[radial-gradient(120%_100%_at_85%_0%,rgba(201,164,92,0.2),transparent_60%)]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 [background-image:linear-gradient(rgba(244,241,234,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(244,241,234,0.045)_1px,transparent_1px)] [background-size:46px_46px]"
                />

                <svg
                  aria-hidden="true"
                  viewBox="0 0 400 400"
                  className="pointer-events-none absolute -right-24 -top-24 h-[320px] w-[320px] text-brass/25 sm:-right-20 sm:-top-20 sm:h-[380px] sm:w-[380px]"
                >
                  <circle cx="200" cy="200" r="196" fill="none" stroke="currentColor" strokeWidth="1" />
                  <circle
                    cx="200"
                    cy="200"
                    r="150"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeDasharray="2 8"
                  />
                  <circle cx="200" cy="200" r="104" fill="none" stroke="currentColor" strokeWidth="1" />
                </svg>

                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-10 -right-2 select-none font-display text-[13rem] leading-none tracking-[0.06em] text-transparent [-webkit-text-stroke:1px_rgba(201,164,92,0.22)] sm:text-[15rem] lg:text-[15rem]"
                >
                  JB
                </span>

                <div className="relative flex aspect-[16/10] flex-col justify-between p-5 sm:aspect-[16/10] sm:p-7 lg:aspect-[4/5]">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-bone/60">
                      <span className="h-1.5 w-1.5 rounded-full bg-brass" />
                      Encuentro de barbería
                    </span>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brass/30 bg-brass/5 text-brass">
                      <Icon name="scissors" className="h-4 w-4" />
                    </span>
                  </div>

                  <p className="relative font-display text-[clamp(2.2rem,10vw,3.2rem)] uppercase leading-[0.9] tracking-[0.01em] text-bone sm:text-[clamp(2.6rem,4vw,3.8rem)]">
                    El oficio
                    <br />
                    <span className="text-brass">se comparte.</span>
                  </p>

                  <div className="relative border-t border-line pt-3 sm:pt-4">
                    <p className="text-[11px] font-semibold uppercase leading-relaxed tracking-[0.16em] text-muted sm:tracking-[0.18em]">
                      Profesionales · Estudiantes · Apasionados
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div aria-hidden="true" className="hidden h-px w-full bg-line lg:block" />
    </section>
  )
}
