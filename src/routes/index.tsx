import { Link, createFileRoute } from '@tanstack/react-router'
import { ShoppingCart, ArrowRight, Star, Truck, Shield, RefreshCw } from 'lucide-react'
import products from '@/data/products'
import { useCart } from '@/context/CartContext'
import type { Product } from '@/data/products'

export const Route = createFileRoute('/')({
  component: HomePage,
})

const categories = ['Todos', 'Paisaje', 'Abstracto', 'Marina', 'Retrato', 'Naturaleza', 'Urbano']

function AddToCartBtn({ product }: { product: Product }) {
  const { addToCart } = useCart()
  return (
    <button
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        addToCart(product)
      }}
      disabled={!product.inStock}
      className="flex items-center gap-2 px-4 py-2.5 bg-amber-400 hover:bg-amber-300 text-black text-sm font-semibold rounded-xl transition-all shadow-lg shadow-amber-500/20 hover:shadow-amber-500/40 hover:-translate-y-0.5 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0"
    >
      <ShoppingCart size={15} />
      {product.inStock ? 'Añadir' : 'Agotado'}
    </button>
  )
}

function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1544967082-d9d25d867d66?w=1600&q=80"
            alt="Arte"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#080810] via-[#080810]/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080810] via-transparent to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-24">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-400 text-xs font-medium tracking-wider uppercase mb-6">
              <Star size={12} />
              Galería de Arte Contemporáneo
            </div>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
              <span className="text-white">Descubre</span>{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-amber-500">
                Arte Único
              </span>
            </h1>
            <p className="text-xl text-white/60 leading-relaxed mb-10 max-w-lg">
              Obras originales de artistas contemporáneos. Cada pieza es irrepetible y llega directamente a tu hogar.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#gallery" className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-black font-semibold rounded-xl transition-all shadow-xl shadow-amber-500/25 hover:shadow-amber-500/40 hover:-translate-y-1">
                Explorar Galería
                <ArrowRight size={18} />
              </a>
              <Link to="/about" className="flex items-center gap-2 px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/15 hover:border-white/30 text-white font-medium rounded-xl transition-all hover:-translate-y-1">
                Conoce más
              </Link>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="absolute bottom-0 left-0 right-0 border-t border-white/10 bg-gradient-to-t from-[#080810]">
          <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-3 gap-6">
            {[
              { value: '500+', label: 'Obras disponibles' },
              { value: '120+', label: 'Artistas' },
              { value: '1,200+', label: 'Coleccionistas' },
            ].map(({ value, label }) => (
              <div key={label} className="text-center">
                <div className="text-2xl font-bold text-amber-400">{value}</div>
                <div className="text-xs text-white/40 mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: Truck, title: 'Envío Asegurado', desc: 'Embalaje especializado para obras de arte a nivel nacional e internacional.' },
            { icon: Shield, title: 'Certificado de Autenticidad', desc: 'Cada obra incluye certificado firmado por el artista.' },
            { icon: RefreshCw, title: 'Devolución Garantizada', desc: '14 días para devolución si la obra no cumple tus expectativas.' },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex gap-4 p-6 rounded-2xl bg-white/3 border border-white/8 hover:border-amber-400/20 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-amber-400/10 flex items-center justify-center flex-shrink-0">
                <Icon size={18} className="text-amber-400" />
              </div>
              <div>
                <h3 className="font-semibold text-white mb-1">{title}</h3>
                <p className="text-sm text-white/40 leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="max-w-7xl mx-auto px-6 pb-32">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <p className="text-amber-400 text-sm font-medium tracking-widest uppercase mb-2">Colección</p>
            <h2 className="text-4xl font-bold text-white">Nuestra Galería</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`px-4 py-1.5 rounded-full text-sm border transition-all ${
                  cat === 'Todos'
                    ? 'bg-amber-400 border-amber-400 text-black font-medium'
                    : 'border-white/15 text-white/50 hover:border-white/30 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <Link
              key={product.id}
              to="/products/$productId"
              params={{ productId: product.id.toString() }}
              className="group relative rounded-2xl overflow-hidden bg-[#0f0f1a] border border-white/8 hover:border-amber-400/30 transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-amber-500/10"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f1a] via-transparent to-transparent opacity-80" />
                {!product.inStock && (
                  <div className="absolute top-3 left-3 px-2.5 py-1 bg-red-500/80 backdrop-blur-sm text-white text-xs font-medium rounded-full">
                    Agotado
                  </div>
                )}
                <div className="absolute top-3 right-3 px-2.5 py-1 bg-black/50 backdrop-blur-sm text-amber-400 text-xs font-medium rounded-full border border-amber-400/20">
                  {product.category}
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-white text-base leading-tight">{product.name}</h3>
                <p className="text-white/40 text-xs mt-1">{product.artist} · {product.year}</p>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-amber-400 font-bold text-lg">
                    ${product.price.toLocaleString('es-CO')}
                  </span>
                  <AddToCartBtn product={product} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-amber-500/20 to-amber-800/10 border border-amber-400/20 p-12 text-center">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.1),transparent_70%)]" />
          <div className="relative">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              ¿Buscas una obra especial?
            </h2>
            <p className="text-white/50 text-lg mb-8 max-w-xl mx-auto">
              Realizamos encargos personalizados. Cuéntanos tu visión y la haremos realidad.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-amber-400 hover:bg-amber-300 text-black font-semibold rounded-xl transition-all shadow-xl shadow-amber-500/25"
            >
              Solicitar Encargo
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
