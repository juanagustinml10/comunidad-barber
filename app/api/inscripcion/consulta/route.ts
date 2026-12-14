import { NextResponse } from 'next/server'
import { db } from '../../../../lib/db'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function normalize(value: string) {
  return value.trim().toLowerCase()
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null)
    const raw = String((body as { dniOrEmail?: unknown } | null)?.dniOrEmail ?? '').trim()

    if (!raw) {
      return NextResponse.json(
        { error: 'Ingres? tu DNI o el correo electr?nico con el que te inscribiste.' },
        { status: 400 }
      )
    }

    const isEmail = raw.includes('@')
    let where: { email: string } | { dni: string }

    if (isEmail) {
      const email = normalize(raw)
      if (!EMAIL_REGEX.test(email)) {
        return NextResponse.json(
          { error: 'Ingres? un correo electr?nico v?lido.' },
          { status: 400 }
        )
      }
      where = { email }
    } else {
      const dni = raw.replace(/[.\s-]/g, '')
      if (!/^\d{6,10}$/.test(dni)) {
        return NextResponse.json(
          { error: 'Ingres? un DNI v?lido (6 a 10 n?meros) o un correo electr?nico.' },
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
      return NextResponse.json(
        { error: 'No encontramos una inscripci?n con los datos ingresados.' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      inscription: {
        name: inscription.name,
        status: inscription.status,
        registeredAt: inscription.registeredAt,
        reference: inscription.id.slice(0, 8).toUpperCase(),
      },
    })
  } catch (error) {
    console.error('Error consulting inscription:', error)
    return NextResponse.json(
      { error: 'No se pudo consultar la inscripci?n. Intent? de nuevo.' },
      { status: 500 }
    )
  }
}
