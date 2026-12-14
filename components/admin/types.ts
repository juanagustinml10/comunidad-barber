export type Inscription = {
  id: string
  name: string
  dni: string
  age: number
  whatsapp: string
  email: string
  city: string
  barberShopName: string | null
  experienceLevel: string
  status: string
  registeredAt: string
}

export const STATUS_LABELS: Record<string, string> = {
  PENDING: 'Pendiente',
  CONFIRMED: 'Confirmada',
  REJECTED: 'Rechazada',
  CANCELLED: 'Cancelada',
}

export const EXPERIENCE_LABELS: Record<string, string> = {
  BEGINNER: 'Principiante',
  INTERMEDIATE: 'Intermedio',
  ADVANCED: 'Avanzado',
}
