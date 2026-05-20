import { useState } from 'react'
import { Send, CheckCircle, User, Mail, MessageSquare, Phone } from 'lucide-react'

function encode(data: Record<string, string>) {
  return Object.entries(data)
    .map(([key, val]) => `${encodeURIComponent(key)}=${encodeURIComponent(val)}`)
    .join('&')
}

export function ContactForm() {
  const [fields, setFields] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    'bot-field': '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setFields({ ...fields, [e.target.name]: e.target.value })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      await fetch('/contact-form.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode({ 'form-name': 'contact', ...fields }),
      })
      setSubmitted(true)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center gap-4">
        <div className="w-16 h-16 rounded-full bg-amber-400/10 flex items-center justify-center">
          <CheckCircle size={32} className="text-amber-400" />
        </div>
        <h3 className="text-xl font-semibold text-white">¡Mensaje enviado!</h3>
        <p className="text-white/50 max-w-xs">
          Gracias por contactarnos. Te responderemos en un plazo de 24 a 48 horas.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <input type="hidden" name="form-name" value="contact" />
      {/* Honeypot */}
      <div className="hidden">
        <input
          name="bot-field"
          value={fields['bot-field']}
          onChange={handleChange}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <div className="relative">
          <User size={16} className="absolute left-3.5 top-3.5 text-white/30 pointer-events-none" />
          <input
            type="text"
            name="name"
            value={fields.name}
            onChange={handleChange}
            placeholder="Nombre completo"
            required
            className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/30 focus:outline-none focus:border-amber-400/60 focus:bg-white/8 transition-all"
          />
        </div>
        <div className="relative">
          <Mail size={16} className="absolute left-3.5 top-3.5 text-white/30 pointer-events-none" />
          <input
            type="email"
            name="email"
            value={fields.email}
            onChange={handleChange}
            placeholder="Correo electrónico"
            required
            className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/30 focus:outline-none focus:border-amber-400/60 focus:bg-white/8 transition-all"
          />
        </div>
      </div>

      <div className="relative">
        <Phone size={16} className="absolute left-3.5 top-3.5 text-white/30 pointer-events-none" />
        <input
          type="tel"
          name="phone"
          value={fields.phone}
          onChange={handleChange}
          placeholder="Teléfono (opcional)"
          className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/30 focus:outline-none focus:border-amber-400/60 transition-all"
        />
      </div>

      <select
        name="subject"
        value={fields.subject}
        onChange={handleChange}
        required
        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-amber-400/60 transition-all appearance-none"
      >
        <option value="" className="bg-[#0f0f1a]">Asunto de consulta</option>
        <option value="Consulta de obra" className="bg-[#0f0f1a]">Consulta sobre una obra</option>
        <option value="Encargo personalizado" className="bg-[#0f0f1a]">Encargo personalizado</option>
        <option value="Envío y entrega" className="bg-[#0f0f1a]">Información de envío</option>
        <option value="Colaboración" className="bg-[#0f0f1a]">Propuesta de colaboración</option>
        <option value="Otro" className="bg-[#0f0f1a]">Otro</option>
      </select>

      <div className="relative">
        <MessageSquare size={16} className="absolute left-3.5 top-3.5 text-white/30 pointer-events-none" />
        <textarea
          name="message"
          value={fields.message}
          onChange={handleChange}
          placeholder="Escribe tu mensaje aquí..."
          required
          rows={5}
          className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/30 focus:outline-none focus:border-amber-400/60 transition-all resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full flex items-center justify-center gap-2 py-3.5 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-black font-semibold rounded-xl transition-all shadow-lg shadow-amber-500/20 hover:shadow-amber-500/40 hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-wait disabled:hover:translate-y-0"
      >
        {loading ? (
          <>
            <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
            Enviando...
          </>
        ) : (
          <>
            <Send size={16} />
            Enviar Mensaje
          </>
        )}
      </button>
    </form>
  )
}
