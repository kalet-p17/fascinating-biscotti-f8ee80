import { Link, createFileRoute } from '@tanstack/react-router'
import { CheckCircle, ArrowLeft } from 'lucide-react'

export const Route = createFileRoute('/checkout/success')({
  component: CheckoutSuccess,
})

function CheckoutSuccess() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-6">
      <div className="rounded-3xl p-12 border border-white/10 bg-[#0f0f1a] text-center max-w-lg">
        <div className="w-20 h-20 rounded-full bg-green-400/10 flex items-center justify-center mx-auto mb-6">
          <CheckCircle size={40} className="text-green-400" />
        </div>
        <h1 className="text-3xl font-bold text-white mb-4">¡Compra exitosa!</h1>
        <p className="text-white/50 mb-8 leading-relaxed">
          Gracias por tu compra. Recibirás un correo de confirmación y tu obra llegará a tu puerta en 5-10 días hábiles.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-amber-400 hover:bg-amber-300 text-black font-semibold rounded-xl transition-all"
        >
          <ArrowLeft size={16} />
          Volver a la Galería
        </Link>
      </div>
    </div>
  )
}
