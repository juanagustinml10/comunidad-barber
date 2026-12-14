interface LayoutProps {
  children: React.ReactNode
  title?: string
}

export default function Layout({ children, title }: LayoutProps) {
  const pageTitle = title || 'Jornada de Barbería'

  return (
    <html lang="es">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>{pageTitle}</title>
        <link rel="icon" href="/favicon.ico" />
        <script src="https://cdn.tailwindcss.com"></script>
      </head>
      <body className="bg-black/80 text-white">
        <header className="border-b border-gray-800/50 backdrop-blur-lg fixed w-full top-0 z-50 bg-black/80">
          <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
            <h1 className="text-xl font-bold text-accent">Jornada Barbería</h1>
            <nav>
              <ul className="flex gap-8 text-gray-400 hover:text-white transition-colors">
                <li><a href="/">Inicio</a></li>
                <li><a href="#sobre">Sobre</a></li>
                <li><a href="#features">Qué encontrarás</a></li>
                <li><a href="#cronograma">Cronograma</a></li>
                <li><a href="#profesionales">Profesionales</a></li>
                <li><a href="#inscripciones">Inscribirme</a></li>
                <li><a href="#faq">FAQ</a></li>
              </ul>
            </nav>
          </div>
        </header>

        <main className="pt-20">
          {children}
        </main>

        <footer className="bg-gray-950 py-16 mt-auto">
          <div className="max-w-6xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
              <div>
                <h3 className="text-xl font-bold text-white mb-4">Jornada Barbería</h3>
                <p className="text-gray-400 text-sm">Un evento dedicado al aprendizaje y crecimiento del sector barbero.</p>
              </div>
              
              <div>
                <h4 className="text-bold text-white mb-4">Enlaces Rápidos</h4>
                <ul className="space-y-2">
                  <li><a href="#inicio" className="text-gray-400 hover:text-white transition-colors">Inicio</a></li>
                  <li><a href="#sobre" className="text-gray-400 hover:text-white transition-colors">Sobre</a></li>
                  <li><a href="#cronograma" className="text-gray-400 hover:text-white transition-colors">Cronograma</a></li>
                  <li><a href="#inscripciones" className="text-gray-400 hover:text-white transition-colors">Inscripciones</a></li>
                </ul>
              </div>
              
              <div>
                <h4 className="text-bold text-white mb-4">Profesionales</h4>
                <ul className="space-y-2">
                  <li><a href="#profesionales" className="text-gray-400 hover:text-white transition-colors">Invitados</a></li>
                </ul>
              </div>
              
              <div>
                <h4 className="text-bold text-white mb-4">Contacto</h4>
                <ul className="space-y-2">
                  <li><a href="mailto:info@jornadabarbieria.com" className="text-gray-400 hover:text-white transition-colors">Email</a></li>
                  <li><a href="https://wa.me/5491123456789" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">WhatsApp</a></li>
                </ul>
              </div>
            </div>
            
            <div className="pt-8 border-t border-gray-800">
              <p className="text-center text-gray-500 text-sm">
                2024 Jornada de Barbería • Todos los derechos reservados
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}