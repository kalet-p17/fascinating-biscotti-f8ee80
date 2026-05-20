import { Link, useRouterState } from '@tanstack/react-router'
import { ShoppingCart, Menu, X, Palette } from 'lucide-react'
import { useState } from 'react'
import { useCart } from '@/context/CartContext'

export function Navbar() {
  const { totalItems, openCart } = useCart()
  const [menuOpen, setMenuOpen] = useState(false)
  const routerState = useRouterState()
  const pathname = routerState.location.pathname

  const links = [
    { to: '/', label: 'Galería' },
    { to: '/about', label: 'Nosotros' },
    { to: '/contact', label: 'Contacto' },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0f]/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center shadow-lg shadow-amber-500/20 group-hover:shadow-amber-500/40 transition-shadow">
            <Palette size={20} className="text-black" />
          </div>
          <div>
            <span className="text-xl font-bold text-white tracking-tight">Arte</span>
            <span className="text-xl font-light text-amber-400 tracking-tight">Galería</span>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={`text-sm font-medium tracking-wide transition-colors ${
                pathname === to
                  ? 'text-amber-400'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Cart button */}
        <div className="flex items-center gap-4">
          <button
            onClick={openCart}
            className="relative p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-amber-400/40 transition-all group"
            aria-label="Abrir carrito"
          >
            <ShoppingCart size={20} className="text-white/80 group-hover:text-white transition-colors" />
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-amber-400 text-black text-xs font-bold rounded-full flex items-center justify-center shadow-lg">
                {totalItems}
              </span>
            )}
          </button>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden p-2 text-white/70 hover:text-white"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menú"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#0a0a0f] border-t border-white/10 px-6 py-4 flex flex-col gap-4">
          {links.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              onClick={() => setMenuOpen(false)}
              className={`text-base font-medium py-2 transition-colors ${
                pathname === to ? 'text-amber-400' : 'text-white/70 hover:text-white'
              }`}
            >
              {label}
            </Link>
          ))}
        </div>
      )}
    </header>
  )
}
