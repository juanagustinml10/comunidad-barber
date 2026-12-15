import { NextResponse, type NextRequest } from 'next/server'
import { Prisma } from '@prisma/client'
import { db } from '../../../lib/db'
import { ADMIN_COOKIE_NAME, verifyAdminToken } from '../../../lib/auth'
import { corsHeaders, preflight } from '../../../lib/cors'

const EXPERIENCE_LEVELS = ['BEGINNER', 'INTERMEDIATE', 'ADVANCED'] as const
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function isAdmin(request: NextRequest): boolean {
  return verifyAdminToken(request.cookies.get(ADMIN_COOKIE_NAME)?.value)
}

function publicJson(body: unknown, init: { status?: number } = {}) {
  return NextResponse.json(body, { ...init, headers: corsHeaders })
}

export async function OPTIONS() {
  return preflight()
}

export async function GET(request: NextRequest) {
  if (!isAdmin(request)) {
    return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
  }

  try {
    const inscriptions = await db.inscription.findMany({
      orderBy: { registeredAt: 'desc' },
    })
    return NextResponse.json({ inscriptions })
  } catch (error) {
    console.error('Error fetching inscriptions:', error)
    return NextResponse.json(
      { error: 'Error al obtener las inscripciones' },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null)
    if (!body || typeof body !== 'object') {
      return publicJson({ error: 'Datos inválidos' }, { status: 400 })
    }

    const name = String(body.name ?? '').trim()
    const dni = String(body.dni ?? '').replace(/[.\s-]/g, '')
    const age = Number(body.age)
    const whatsapp = String(body.whatsapp ?? '').replace(/\D/g, '')
    const email = String(body.email ?? '').trim().toLowerCase()
    const city = String(body.city ?? '').trim()
    const barberShopName = String(body.barberShopName ?? '').trim()
    const experienceLevel = String(body.experienceLevel ?? '').trim().toUpperCase()

    if (!name || !dni || !email || !whatsapp || !city || !body.age || !experienceLevel) {
      return publicJson(
        { error: 'Todos los campos obligatorios deben completarse' },
        { status: 400 }
      )
    }

    if (name.length < 3 || name.length > 120) {
      return publicJson(
        { error: 'Ingresá nombre y apellido válidos' },
        { status: 400 }
      )
    }

    if (!/^\d{6,10}$/.test(dni)) {
      return publicJson(
        { error: 'El DNI debe tener entre 6 y 10 números' },
        { status: 400 }
      )
    }

    if (!Number.isInteger(age) || age < 16 || age > 100) {
      return publicJson(
        { error: 'La edad debe estar entre 16 y 100 años' },
        { status: 400 }
      )
    }

    if (!/^\d{8,15}$/.test(whatsapp)) {
      return publicJson(
        { error: 'Ingresá un número de WhatsApp válido con código de área' },
        { status: 400 }
      )
    }

    if (!EMAIL_REGEX.test(email)) {
      return publicJson(
        { error: 'El correo electrónico no es válido' },
        { status: 400 }
      )
    }

    if (city.length < 2 || city.length > 120) {
      return publicJson(
        { error: 'Ingresá una ciudad o localidad válida' },
        { status: 400 }
      )
    }

    if (
      !EXPERIENCE_LEVELS.includes(
        experienceLevel as (typeof EXPERIENCE_LEVELS)[number]
      )
    ) {
      return publicJson(
        { error: 'El nivel de experiencia no es válido' },
        { status: 400 }
      )
    }

    const existing = await db.inscription.findFirst({
      where: { OR: [{ dni }, { email }] },
      select: { dni: true, email: true },
    })

    if (existing) {
      const field = existing.dni === dni ? 'DNI' : 'correo electrónico'
      return publicJson(
        { error: `Ya existe una inscripción con este ${field}` },
        { status: 409 }
      )
    }

    const inscription = await db.inscription.create({
      data: {
        name,
        dni,
        age,
        whatsapp,
        email,
        city,
        barberShopName: barberShopName || null,
        experienceLevel,
        status: 'PENDING',
      },
    })

    return publicJson(
      {
        message: 'Inscripción exitosa',
        inscription: {
          id: inscription.id,
          name: inscription.name,
          status: inscription.status,
          registeredAt: inscription.registeredAt,
        },
      },
      { status: 201 }
    )
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === 'P2002'
    ) {
      return publicJson(
        { error: 'Ya existe una inscripción con este DNI o correo electrónico' },
        { status: 409 }
      )
    }

    console.error('Error creating inscription:', error)
    return publicJson(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}
