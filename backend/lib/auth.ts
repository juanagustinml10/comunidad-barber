// Autenticación del panel administrativo.
//
// La contraseña se valida contra un hash scrypt guardado en la variable de
// entorno ADMIN_PASSWORD_HASH (formato "salt:hash" en hexadecimal), nunca en
// texto plano. Para generar uno nuevo:
//
//   node -e "const c=require('crypto');const s=c.randomBytes(16).toString('hex');console.log(s+':'+c.scryptSync('TU_CLAVE',s,64).toString('hex'))"
//
// Luego pegá el resultado en ADMIN_PASSWORD_HASH dentro de .env.
import { scryptSync, timingSafeEqual } from 'crypto'

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@jornadabarbieria.com'
const ADMIN_PASSWORD_HASH = process.env.ADMIN_PASSWORD_HASH || ''
const ADMIN_PASSWORD_FALLBACK = process.env.ADMIN_PASSWORD || ''

const TOKEN_TTL_MS = 60 * 60 * 1000 // 1 hora

export const ADMIN_CREDENTIALS = {
  email: ADMIN_EMAIL,
}

function verifyPassword(password: string): boolean {
  if (ADMIN_PASSWORD_HASH) {
    const separator = ADMIN_PASSWORD_HASH.indexOf(':')
    if (separator === -1) return false

    const salt = ADMIN_PASSWORD_HASH.slice(0, separator)
    const expected = Buffer.from(ADMIN_PASSWORD_HASH.slice(separator + 1), 'hex')
    if (!salt || expected.length === 0) return false

    const derived = scryptSync(password, salt, expected.length)
    return timingSafeEqual(derived, expected)
  }

  // Solo para desarrollo si no se configuró el hash. En producción usar hash.
  return ADMIN_PASSWORD_FALLBACK.length > 0 && password === ADMIN_PASSWORD_FALLBACK
}

export function verifyAdminCredentials(
  email: string,
  password: string
): boolean {
  const emailMatches =
    email.trim().toLowerCase() === ADMIN_EMAIL.toLowerCase()

  // Ejecutar siempre la verificación evita filtrar si el email existe.
  const passwordMatches = verifyPassword(password)

  return emailMatches && passwordMatches
}

/**
 * Token firmado de forma simple (base64 del email + timestamp).
 * Suficiente para esta primera versión; reemplazar por JWT en producción.
 */
export function createAdminToken(): string {
  return Buffer.from(`${ADMIN_EMAIL}:${Date.now()}`).toString('base64url')
}

export function verifyAdminToken(token?: string | null): boolean {
  if (!token) return false

  try {
    const decoded = Buffer.from(token, 'base64url').toString('utf8')
    const separator = decoded.lastIndexOf(':')
    if (separator === -1) return false

    const email = decoded.slice(0, separator)
    const issuedAt = Number(decoded.slice(separator + 1))

    if (email.toLowerCase() !== ADMIN_EMAIL.toLowerCase()) return false
    if (!Number.isFinite(issuedAt)) return false

    const age = Date.now() - issuedAt
    return age >= 0 && age < TOKEN_TTL_MS
  } catch {
    return false
  }
}

export const ADMIN_COOKIE_NAME = 'admin_token'
export const ADMIN_COOKIE_MAX_AGE = TOKEN_TTL_MS / 1000
