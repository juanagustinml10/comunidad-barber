import Link from 'next/link'

export const metadata = {
  title: 'Servicio de inscripciones | Jornada de Barbería',
}

export default function BackendHome() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center gap-6 px-5 py-12">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-brass">
          Jornada de Barbería
        </p>
        <h1 className="mt-4 font-display text-4xl uppercase leading-none text-bone sm:text-5xl">
          Servicio de inscripciones
        </h1>
      </div>
      <p className="text-sm leading-relaxed text-muted">
        Este dominio responde las inscripciones y la consulta pública de estado.
        La web pública se publica por separado en Cloudflare.
      </p>
      <Link
        href="/admin"
        className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-brass px-6 py-3 text-[11px] font-bold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-brass-soft sm:w-auto sm:self-start"
      >
        Acceso organizadores
      </Link>
    </main>
  )
}
