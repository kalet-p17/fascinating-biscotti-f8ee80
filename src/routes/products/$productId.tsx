import { Link, createFileRoute } from '@tanstack/react-router'
import { ArrowLeft, ShoppingCart, Ruler, Palette, Calendar, Tag, CheckCircle, XCircle } from 'lucide-react'
import products from '../../data/products'
import { useCart } from '@/context/CartContext'

export const Route = createFileRoute('/products/$productId')({
  component: ProductDetail,
  loader: async ({ params }) => {
    const product = products.find((p) => p.id === +params.productId)
    if (!product) throw new Error('Obra no encontrada')
    return product
  },
})

function ProductDetail() {
  const product = Route.useLoaderData()
  const { addToCart } = useCart()

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3)

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-white/50 hover:text-amber-400 text-sm mb-10 transition-colors"
      >
        <ArrowLeft size={16} />
        Volver a la Galería
      </Link>

      <div className="grid md:grid-cols-2 gap-16">
        {/* Image */}
        <div className="relative">
          <div className="rounded-2xl overflow-hidden aspect-[4/5]">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute top-4 right-4 px-3 py-1.5 bg-black/60 backdrop-blur-sm text-amber-400 text-xs font-medium rounded-full border border-amber-400/20">
            {product.category}
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <div className="flex items-center gap-2 text-white/40 text-sm mb-3">
            <span className="text-amber-400">{product.artist}</span>
            <span>·</span>
            <span>{product.year}</span>
          </div>

          <h1 className="text-4xl font-bold text-white mb-4">{product.name}</h1>

          <div className="flex items-center gap-2 mb-6">
            {product.inStock ? (
              <span className="flex items-center gap-1.5 text-green-400 text-sm">
                <CheckCircle size={14} />
                Disponible
              </span>
            ) : (
              <span className="flex items-center gap-1.5 text-red-400 text-sm">
                <XCircle size={14} />
                Agotado
              </span>
            )}
          </div>

          <p className="text-white/60 leading-relaxed mb-8">{product.description}</p>

          {/* Specs */}
          <div className="grid grid-cols-2 gap-3 mb-8">
            {[
              { icon: Ruler, label: 'Dimensiones', value: product.dimensions },
              { icon: Palette, label: 'Técnica', value: product.technique },
              { icon: Calendar, label: 'Año', value: product.year.toString() },
              { icon: Tag, label: 'Categoría', value: product.category },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="p-3 rounded-xl bg-white/5 border border-white/8">
                <div className="flex items-center gap-2 text-white/40 text-xs mb-1">
                  <Icon size={12} />
                  {label}
                </div>
                <p className="text-white text-sm font-medium">{value}</p>
              </div>
            ))}
          </div>

          {/* Price and CTA */}
          <div className="mt-auto pt-6 border-t border-white/10">
            <div className="flex items-end justify-between mb-6">
              <div>
                <p className="text-white/40 text-xs mb-1">Precio</p>
                <p className="text-4xl font-bold text-amber-400">
                  ${product.price.toLocaleString('es-CO')}
                </p>
              </div>
              <p className="text-white/30 text-xs text-right max-w-[140px]">
                Incluye certificado de autenticidad
              </p>
            </div>
            <button
              onClick={() => addToCart(product)}
              disabled={!product.inStock}
              className="w-full flex items-center justify-center gap-2 py-4 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-black font-bold text-lg rounded-xl transition-all shadow-xl shadow-amber-500/25 hover:shadow-amber-500/40 hover:-translate-y-0.5 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0"
            >
              <ShoppingCart size={20} />
              {product.inStock ? 'Agregar al Carrito' : 'Sin Disponibilidad'}
            </button>
            <Link
              to="/contact"
              className="mt-3 w-full flex items-center justify-center py-3 text-white/50 hover:text-amber-400 text-sm transition-colors"
            >
              ¿Tienes alguna pregunta? Contáctanos
            </Link>
          </div>
        </div>
      </div>

      {/* Related works */}
      {related.length > 0 && (
        <div className="mt-24">
          <h2 className="text-2xl font-bold text-white mb-8">Obras relacionadas</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((p) => (
              <Link
                key={p.id}
                to="/products/$productId"
                params={{ productId: p.id.toString() }}
                className="group rounded-2xl overflow-hidden bg-[#0f0f1a] border border-white/8 hover:border-amber-400/30 transition-all hover:-translate-y-1"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-white">{p.name}</h3>
                  <p className="text-white/40 text-sm mt-1">{p.artist}</p>
                  <p className="text-amber-400 font-bold mt-2">${p.price.toLocaleString('es-CO')}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
