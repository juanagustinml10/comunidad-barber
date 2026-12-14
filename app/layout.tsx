import './globals.css'
import type { Metadata, Viewport } from 'next'
import { Bebas_Neue, Inter } from 'next/font/google'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const bebas = Bebas_Neue({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-display',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Jornada de Barbería | Mucho más que una jornada',
  description:
    'Una jornada para compartir entre barberos: actividades, invitados especiales, capacitaciones y sorteos. Inscribite.',
  keywords: [
    'jornada de barbería',
    'encuentro de barberos',
    'evento de barbería',
    'comunidad barbera',
  ],
  openGraph: {
    title: 'Jornada de Barbería',
    description:
      'Mucho más que una jornada de barbería. Un espacio para compartir, aprender, conectar y crecer.',
    type: 'website',
    locale: 'es_AR',
  },
}

export const viewport: Viewport = {
  themeColor: '#0a0a0b',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className={`${inter.variable} ${bebas.variable}`}>
      <body>
        <noscript>
          <style>{`.reveal { opacity: 1; transform: none; }`}</style>
        </noscript>
        {children}
      </body>
    </html>
  )
}
