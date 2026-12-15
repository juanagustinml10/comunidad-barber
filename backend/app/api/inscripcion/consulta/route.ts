import { NextResponse } from 'next/server'
import { db } from '../../../../lib/db'
import { corsHeaders, preflight } from '../../../../lib/cors'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function normalize(value: string) {
  return value.trim().toLowerCase()
}

function publicJson(body: unknown, init: { status?: number } = {}) {
  return NextResponse.json(body, { ...init, headers: corsHeaders })
}

export async function OPTIONS() {
  return preflight()
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null)
    const raw = String((body as { dniOrEmail?: unknown } | null)?.dniOrEmail ?? '').trim()

    if (!raw) {
      return publicJson(
        { error: 'Ingresá tu DNI o el correo electrónico con el que te inscribiste.' },
        { status: 400 }
      )
    }

    const isEmail = raw.includes('@')
    let where: { email: string } | { dni: string }

    if (isEmail) {
      const email = normalize(raw)
      if (!EMAIL_REGEX.test(email)) {
        return publicJson(
          { error: 'Ingresá un correo electrónico válido.' },
          { status: 400 }
        )
      }
      where = { email }
    } else {
      const dni = raw.replace(/[.\s-]/g, '')
      if (!/^\d{6,10}$/.test(dni)) {
        return publicJson(
          { error: 'Ingresá un DNI válido (6 a 10 números) o un correo electrónico.' },
          { status: 400 }
        )
      }
      where = { dni }
    }

    const inscription = await db.inscription.findFirst({
      where,
      select: {
        id: true,
        name: true,
        status: true,
        registeredAt: true,
      },
    })

    if (!inscription) {
      return publicJson(
        { error: 'No hay registros con los datos ingresados.' },
        { status: 404 }
      )
    }

    return publicJson({
      inscription: {
        name: inscription.name,
        status: inscription.status,
        registeredAt: inscription.registeredAt,
        reference: inscription.id.slice(0, 8).toUpperCase(),
      },
    })
  } catch (error) {
    console.error('Error consulting inscription:', error)
    return publicJson(
      { error: 'No se pudo consultar la inscripción. Intentá de nuevo.' },
      { status: 500 }
    )
  }
}
