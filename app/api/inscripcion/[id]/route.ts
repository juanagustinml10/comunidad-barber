import { NextResponse, type NextRequest } from 'next/server'
import { Prisma } from '@prisma/client'
import { db } from '../../../../lib/db'
import { ADMIN_COOKIE_NAME, verifyAdminToken } from '../../../../lib/auth'

const STATUSES = ['PENDING', 'CONFIRMED', 'REJECTED', 'CANCELLED'] as const

type RouteContext = { params: Promise<{ id: string }> }

function isAdmin(request: NextRequest): boolean {
  return verifyAdminToken(request.cookies.get(ADMIN_COOKIE_NAME)?.value)
}

export async function PATCH(request: NextRequest, { params }: RouteContext) {
  if (!isAdmin(request)) {
    return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
  }

  try {
    const { id } = await params
    const body = await request.json().catch(() => null)
    const status = String(body?.status ?? '').toUpperCase()

    if (!STATUSES.includes(status as (typeof STATUSES)[number])) {
      return NextResponse.json({ error: 'Estado inválido' }, { status: 400 })
    }

    const inscription = await db.inscription.update({
      where: { id },
      data: { status },
    })

    return NextResponse.json({ inscription })
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === 'P2025'
    ) {
      return NextResponse.json(
        { error: 'La inscripción no existe' },
        { status: 404 }
      )
    }

    console.error('Error updating inscription:', error)
    return NextResponse.json(
      { error: 'Error al actualizar la inscripción' },
      { status: 500 }
    )
  }
}

export async function DELETE(request: NextRequest, { params }: RouteContext) {
  if (!isAdmin(request)) {
    return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
  }

  try {
    const { id } = await params

    await db.inscription.delete({ where: { id } })

    return NextResponse.json({ success: true })
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === 'P2025'
    ) {
      return NextResponse.json(
        { error: 'La inscripción no existe' },
        { status: 404 }
      )
    }

    console.error('Error deleting inscription:', error)
    return NextResponse.json(
      { error: 'Error al eliminar la inscripción' },
      { status: 500 }
    )
  }
}
