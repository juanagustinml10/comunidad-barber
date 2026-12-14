import { EVENT } from '../../lib/event'
import Icon from '../ui/Icon'

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative isolate overflow-hidden bg-ink pt-16 sm:pt-[72px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(70%_55%_at_78%_8%,rgba(201,164,92,0.13),transparent_65%)]"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 pb-10 pt-6 sm:gap-12 sm:pb-16 sm:pt-12 lg:min-h-[calc(100svh-72px)] lg:grid-cols-12 lg:items-center lg:gap-12 lg:pb-16 lg:pt-6">
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <p className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-bone/80">
                <span className="h-1.5 w-1.5 rounded-full bg-brass" />
                {EVENT.kicker}
              </p>
              <p className="inline-flex items-center rounded-full border border-brass/30 bg-brass/[0.07] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-brass">
                {EVENT.status}
              </p>
            </div>

            <h1 className="mt-5 font-display text-[clamp(3.2rem,15.5vw,4.8rem)] uppercase leading-[0.84] tracking-[0.01em] text-bone sm:mt-7 sm:text-[clamp(4rem,12vw,6rem)] lg:text-[clamp(4.2rem,7vw,6.8rem)]">
              <span className="sr-only">{EVENT.shortName}: </span>
              {EVENT.headline[0]}
              <br />
              {EVENT.headline[1]}
              <br />
              <span className="text-brass">{EVENT.headline[2]}</span>
            </h1>

            <p className="mt-4 max-w-[22rem] text-[15px] leading-relaxed text-bone/65 sm:mt-6 sm:max-w-md sm:text-base">
              {EVENT.description}
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center">
              <a
                href="#inscripciones"
                className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-brass px-7 py-3.5 text-[11px] font-bold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-brass-soft sm:w-auto"
              >
                Quiero inscribirme
                <Icon name="arrow-right" className="h-4 w-4" />
              </a>
              <a
                href="#sobre"
                className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full border border-white/20 px-7 py-3.5 text-[11px] font-bold uppercase tracking-[0.16em] text-bone transition-colors hover:border-white/50 hover:bg-white/5 sm:w-auto"
              >
                Conocer el encuentro
              </a>
            </div>

            <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted sm:mt-9">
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

          <div className="lg:col-span-6">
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

      <div aria-hidden="true" className="h-px w-full bg-line" />
    </section>
  )
}
