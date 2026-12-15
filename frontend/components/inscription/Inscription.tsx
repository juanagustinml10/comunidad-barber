'use client'

import { useState } from 'react'
import { EVENT } from '../../lib/event'
import { apiUrl } from '../../lib/api'
import Icon from '../ui/Icon'
import Reveal from '../ui/Reveal'
import SectionLabel from '../ui/SectionLabel'

const INITIAL_FORM = {
  name: '',
  dni: '',
  age: '',
  whatsapp: '',
  email: '',
  city: '',
  barberShopName: '',
  experienceLevel: 'BEGINNER',
}

type FormState = typeof INITIAL_FORM
type FormErrors = Partial<Record<keyof FormState, string>>
type SuccessState = { id: string; name: string } | null

function validate(form: FormState): FormErrors {
  const errors: FormErrors = {}
  const name = form.name.trim()
  const dni = form.dni.replace(/[.\s-]/g, '')
  const age = Number(form.age)
  const whatsapp = form.whatsapp.replace(/\D/g, '')
  const email = form.email.trim()
  const city = form.city.trim()

  if (name.length < 3) errors.name = 'Ingresá tu nombre y apellido.'
  if (!/^\d{6,10}$/.test(dni)) errors.dni = 'El DNI debe tener entre 6 y 10 números.'
  if (!Number.isInteger(age) || age < 16 || age > 100)
    errors.age = 'Ingresá una edad entre 16 y 100 años.'
  if (!/^\d{8,15}$/.test(whatsapp))
    errors.whatsapp = 'Ingresá el número con código de área, solo números.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    errors.email = 'Ingresá un correo electrónico válido.'
  if (city.length < 2) errors.city = 'Ingresá tu ciudad o localidad.'

  return errors
}

export default function Inscription() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM)
  const [errors, setErrors] = useState<FormErrors>({})
  const [serverError, setServerError] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState<SuccessState>(null)

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = event.target
    setForm((previous) => ({ ...previous, [name]: value }))
    setErrors((previous) => {
      if (!previous[name as keyof FormState]) return previous
      const next = { ...previous }
      delete next[name as keyof FormState]
      return next
    })
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setServerError('')

    const validationErrors = validate(form)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) return

    setLoading(true)

    try {
      const response = await fetch(apiUrl('/api/inscripcion'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          dni: form.dni.trim(),
          age: Number(form.age),
          whatsapp: form.whatsapp.trim(),
          email: form.email.trim(),
          city: form.city.trim(),
          barberShopName: form.barberShopName.trim(),
          experienceLevel: form.experienceLevel,
        }),
      })

      const data = await response.json().catch(() => ({}))

      if (!response.ok) {
        throw new Error(data.error || 'No se pudo completar la inscripción')
      }

      setSuccess({ id: data.inscription.id, name: form.name.trim() })
      setForm(INITIAL_FORM)
    } catch (error) {
      setServerError(
        error instanceof Error
          ? error.message
          : 'No se pudo completar la inscripción'
      )
    } finally {
      setLoading(false)
    }
  }

  const inputClass = (field: keyof FormState) =>
    `min-h-[52px] w-full rounded-lg border bg-bone/40 px-4 py-3 text-base text-ink placeholder:text-ink/30 transition-colors focus:outline-none focus:ring-1 ${
      errors[field]
        ? 'border-[#b84a45] focus:border-[#a83e39] focus:ring-[#b84a45]/20'
        : 'border-[#d8d2c6] focus:border-brass focus:ring-brass/30'
    }`

  const labelClass =
    'mb-2 block text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/60'

  return (
    <section
      id="inscripciones"
      className="scroll-mt-20 border-b border-[#d8d2c6] bg-bone py-14 text-ink sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionLabel index="03" tone="light">Inscripciones</SectionLabel>
              <h2 className="mt-6 font-display text-[clamp(2.6rem,7vw,4.6rem)] uppercase leading-[0.92] tracking-[0.01em]">
                Quiero
                <br />
                <span className="text-brass">ser parte</span>
              </h2>
              <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-ink/70 sm:text-base">
                Completá tus datos y te contactamos con las novedades del
                encuentro.
              </p>
            </Reveal>

            <Reveal delay={120}>
              <p className="mt-6 text-sm leading-relaxed text-ink/70 sm:text-base">
                ¿Dudas antes de anotarte?
              </p>
              <a
                href={`https://wa.me/${EVENT.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#8a6a2f] underline-offset-4 hover:underline"
              >
                Escribinos por WhatsApp
                <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
              </a>

              <div className="mt-8 border-t border-[#d8d2c6] pt-5">
                <p className="text-sm text-ink/70">¿Ya te inscribiste?</p>
                <a
                  href="#consulta"
                  className="mt-2 inline-flex min-h-[44px] items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:text-brass"
                >
                  Consultar mi inscripción
                  <Icon name="arrow-right" className="h-4 w-4" />
                </a>
              </div>
            </Reveal>
          </div>

          <div
            id="formulario"
            className="scroll-mt-24 lg:col-span-7"
          >
            <Reveal delay={80}>
              <div className="rounded-2xl border border-[#d8d2c6] bg-white p-5 sm:p-7 lg:p-8">
                {success ? (
                  <div className="flex min-h-[420px] flex-col items-center justify-center py-6 text-center">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full border border-brass/40 bg-brass/10 text-brass">
                      <Icon name="check" className="h-7 w-7" />
                    </span>
                    <h3 className="mt-6 font-display text-4xl uppercase leading-none tracking-[0.02em] text-ink">
                      ¡Ya sos parte!
                    </h3>
                    <p className="mt-3 text-[15px] text-ink/75">
                      Gracias, {success.name}. Tu lugar quedó registrado.
                    </p>
                    <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink/65">
                      Guardá tu número de inscripción. Te vamos a contactar con
                      las novedades del encuentro.
                    </p>
                    <p className="mt-5 rounded-lg border border-[#d8d2c6] bg-bone px-4 py-2.5 font-mono text-sm tracking-[0.2em] text-[#8a6a2f]">
                      {success.id.slice(0, 8).toUpperCase()}
                    </p>
                    <button
                      onClick={() => setSuccess(null)}
                      className="mt-7 inline-flex min-h-[48px] items-center gap-2 rounded-full border border-ink/25 px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:border-brass hover:text-brass"
                    >
                      Anotar a otra persona
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                    {serverError && (
                      <div
                        role="alert"
                        className="rounded-lg border border-[#a85450]/50 bg-[#a85450]/10 p-4 text-sm text-[#b84a45]"
                      >
                        {serverError}
                      </div>
                    )}

                    <div>
                      <label htmlFor="name" className={labelClass}>
                        Nombre y apellido <span className="text-[#8a6a2f]">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Juan Pérez"
                        autoComplete="name"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'name-error' : undefined}
                        className={inputClass('name')}
                      />
                      {errors.name && (
                        <p
                          id="name-error"
                          className="mt-1.5 text-xs text-[#b84a45]"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="dni" className={labelClass}>
                          DNI <span className="text-[#8a6a2f]">*</span>
                        </label>
                        <input
                          id="dni"
                          name="dni"
                          type="text"
                          inputMode="numeric"
                          value={form.dni}
                          onChange={handleChange}
                          placeholder="12345678"
                          aria-invalid={Boolean(errors.dni)}
                          aria-describedby={errors.dni ? 'dni-error' : undefined}
                          className={inputClass('dni')}
                        />
                        {errors.dni && (
                          <p
                            id="dni-error"
                            className="mt-1.5 text-xs text-[#b84a45]"
                          >
                            {errors.dni}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="age" className={labelClass}>
                          Edad <span className="text-[#8a6a2f]">*</span>
                        </label>
                        <input
                          id="age"
                          name="age"
                          type="number"
                          inputMode="numeric"
                          min={16}
                          max={100}
                          value={form.age}
                          onChange={handleChange}
                          placeholder="28"
                          aria-invalid={Boolean(errors.age)}
                          aria-describedby={errors.age ? 'age-error' : undefined}
                          className={inputClass('age')}
                        />
                        {errors.age && (
                          <p
                            id="age-error"
                            className="mt-1.5 text-xs text-[#b84a45]"
                          >
                            {errors.age}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="whatsapp" className={labelClass}>
                        WhatsApp <span className="text-[#8a6a2f]">*</span>
                      </label>
                      <input
                        id="whatsapp"
                        name="whatsapp"
                        type="tel"
                        inputMode="tel"
                        value={form.whatsapp}
                        onChange={handleChange}
                        placeholder="5491123456789"
                        autoComplete="tel"
                        aria-invalid={Boolean(errors.whatsapp)}
                        aria-describedby={
                          errors.whatsapp ? 'whatsapp-error' : 'whatsapp-hint'
                        }
                        className={inputClass('whatsapp')}
                      />
                      {errors.whatsapp ? (
                        <p
                          id="whatsapp-error"
                          className="mt-1.5 text-xs text-[#b84a45]"
                        >
                          {errors.whatsapp}
                        </p>
                      ) : (
                        <p
                          id="whatsapp-hint"
                          className="mt-1.5 text-xs text-ink/55"
                        >
                          Incluí el código de país y área. Ejemplo:
                          5491123456789.
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className={labelClass}>
                        Correo electrónico <span className="text-[#8a6a2f]">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="juan@email.com"
                        autoComplete="email"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? 'email-error' : undefined
                        }
                        className={inputClass('email')}
                      />
                      {errors.email && (
                        <p
                          id="email-error"
                          className="mt-1.5 text-xs text-[#b84a45]"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="city" className={labelClass}>
                          Ciudad o localidad{' '}
                          <span className="text-[#8a6a2f]">*</span>
                        </label>
                        <input
                          id="city"
                          name="city"
                          type="text"
                          value={form.city}
                          onChange={handleChange}
                          placeholder="Buenos Aires"
                          autoComplete="address-level2"
                          aria-invalid={Boolean(errors.city)}
                          aria-describedby={
                            errors.city ? 'city-error' : undefined
                          }
                          className={inputClass('city')}
                        />
                        {errors.city && (
                          <p
                            id="city-error"
                            className="mt-1.5 text-xs text-[#b84a45]"
                          >
                            {errors.city}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="barberShopName" className={labelClass}>
                          Barbería{' '}
                          <span className="normal-case tracking-normal text-ink/45">
                            (opcional)
                          </span>
                        </label>
                        <input
                          id="barberShopName"
                          name="barberShopName"
                          type="text"
                          value={form.barberShopName}
                          onChange={handleChange}
                          placeholder="Mi barbería"
                          className={inputClass('barberShopName')}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="experienceLevel" className={labelClass}>
                        Experiencia en barbería{' '}
                        <span className="text-[#8a6a2f]">*</span>
                      </label>
                      <select
                        id="experienceLevel"
                        name="experienceLevel"
                        value={form.experienceLevel}
                        onChange={handleChange}
                        className={inputClass('experienceLevel')}
                      >
                        <option value="BEGINNER">Principiante</option>
                        <option value="INTERMEDIATE">Intermedio</option>
                        <option value="ADVANCED">Avanzado</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="mt-2 inline-flex min-h-[54px] w-full items-center justify-center gap-2 rounded-full bg-brass px-6 py-3.5 text-[11px] font-bold uppercase tracking-[0.18em] text-ink transition-colors hover:bg-brass-soft disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {loading ? (
                        'Enviando inscripción…'
                      ) : (
                        <>
                          Quiero participar
                          <Icon name="arrow-right" className="h-4 w-4" />
                        </>
                      )}
                    </button>

                    <p className="text-center text-xs leading-relaxed text-ink/55">
                      Al inscribirte aceptás que te contactemos por WhatsApp o
                      email con información del evento. Tus datos no se
                      comparten con terceros.
                    </p>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
