import { HeadContent, Outlet, Scripts, createRootRoute } from '@tanstack/react-router'
import { CartProvider } from '@/context/CartContext'
import { Navbar } from '@/components/Navbar'
import { CartDrawer } from '@/components/CartDrawer'
import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'ArteGalería — Obras de Arte Originales' },
      { name: 'description', content: 'Galería de arte online con pinturas, acuarelas y obras únicas de artistas contemporáneos.' },
    ],
  }),
  component: RootDocument,
})

function RootDocument() {
  return (
    <html lang="es">
      <head>
        <HeadContent />
      </head>
      <body className="bg-[#080810] text-white min-h-screen">
        <CartProvider>
          <Navbar />
          <CartDrawer />
          <main className="pt-20">
            <Outlet />
          </main>
          <Footer />
        </CartProvider>
        <Scripts />
      </body>
    </html>
  )
}

function Footer() {
  return (
    <footer className="mt-32 border-t border-white/10 bg-[#0a0a0f]">
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-12">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xl font-bold text-white">Arte</span>
            <span className="text-xl font-light text-amber-400">Galería</span>
          </div>
          <p className="text-white/40 text-sm leading-relaxed">
            Conectamos a coleccionistas y amantes del arte con artistas contemporáneos de todo el mundo. Cada obra es única e irrepetible.
          </p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Navegación</h4>
          <ul className="space-y-2">
            {['Galería', 'Nosotros', 'Contacto'].map((item) => (
              <li key={item}>
                <a href="/" className="text-white/40 hover:text-amber-400 text-sm transition-colors">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Contacto</h4>
          <ul className="space-y-2 text-sm text-white/40">
            <li>info@artegaleria.com</li>
            <li>+57 (1) 234-5678</li>
            <li>Bogotá, Colombia</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/5 px-6 py-5">
        <p className="text-center text-white/20 text-xs">
          © 2024 ArteGalería. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  )
}
