import { NextResponse } from 'next/server'

const configuredOrigin = process.env.CORS_ORIGIN?.replace(/\/+$/, '')

export const corsHeaders: Record<string, string> = {
  'Access-Control-Allow-Origin': configuredOrigin || '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Max-Age': '86400',
  ...(configuredOrigin ? { Vary: 'Origin' } : {}),
}

export function preflight() {
  return new NextResponse(null, { status: 204, headers: corsHeaders })
}
