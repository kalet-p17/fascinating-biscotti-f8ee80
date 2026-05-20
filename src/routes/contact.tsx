import { createFileRoute } from '@tanstack/react-router'
import { MapPin, Mail, Phone, Clock } from 'lucide-react'
import { ContactForm } from '@/components/ContactForm'

export const Route = createFileRoute('/contact')({
  component: ContactPage,
})

function ContactPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <p className="text-amber-400 text-sm font-medium tracking-widest uppercase mb-4">Estamos aquí</p>
        <h1 className="text-5xl font-bold text-white mb-4">Contáctanos</h1>
        <p className="text-white/50 text-lg">
          ¿Tienes alguna pregunta sobre una obra, quieres un encargo personalizado, o simplemente deseas conocer más? Nos encantaría saber de ti.
        </p>
      </div>

      <div className="grid lg:grid-cols-5 gap-12">
        {/* Contact Info */}
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-2xl bg-[#0f0f1a] border border-white/8 p-6">
            <h2 className="text-xl font-semibold text-white mb-6">Información de contacto</h2>
            <div className="space-y-5">
              {[
                { icon: MapPin, label: 'Dirección', value: 'Calle 93 # 11-27, Bogotá, Colombia' },
                { icon: Mail, label: 'Correo', value: 'info@artegaleria.com' },
                { icon: Phone, label: 'Teléfono', value: '+57 (1) 234-5678' },
                { icon: Clock, label: 'Horario', value: 'Lun–Sáb: 9am – 7pm' },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-400/10 flex items-center justify-center flex-shrink-0">
                    <Icon size={18} className="text-amber-400" />
                  </div>
                  <div>
                    <p className="text-white/30 text-xs mb-0.5">{label}</p>
                    <p className="text-white text-sm">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Map placeholder */}
          <div className="rounded-2xl overflow-hidden border border-white/8 aspect-[4/3] bg-[#0f0f1a] flex items-center justify-center">
            <div className="text-center">
              <MapPin size={36} className="text-amber-400/40 mx-auto mb-3" />
              <p className="text-white/30 text-sm">Bogotá, Colombia</p>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="lg:col-span-3">
          <div className="rounded-2xl bg-[#0f0f1a] border border-white/8 p-8">
            <h2 className="text-xl font-semibold text-white mb-6">Envíanos un mensaje</h2>
            <ContactForm />
          </div>
        </div>
      </div>

      {/* FAQ teaser */}
      <div className="mt-20 grid md:grid-cols-3 gap-6">
        {[
          {
            q: '¿Cómo funciona el envío?',
            a: 'Las obras se empacan con materiales especializados. El tiempo de entrega es de 5-10 días hábiles a nivel nacional.',
          },
          {
            q: '¿Puedo devolver una obra?',
            a: 'Sí, tienes 14 días desde la recepción para solicitar una devolución sin necesidad de justificación.',
          },
          {
            q: '¿Las obras son originales?',
            a: 'Absolutamente. Cada obra incluye un certificado de autenticidad firmado por el artista y verificado por nosotros.',
          },
        ].map(({ q, a }) => (
          <div key={q} className="p-6 rounded-2xl bg-white/3 border border-white/8">
            <h3 className="font-semibold text-white mb-2 text-sm">{q}</h3>
            <p className="text-white/40 text-sm leading-relaxed">{a}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
