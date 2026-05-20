import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRight, Award, Globe, Heart, Users } from 'lucide-react'

export const Route = createFileRoute('/about')({
  component: AboutPage,
})

const team = [
  {
    name: 'Ana García',
    role: 'Directora Artística',
    img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80',
    bio: 'Con más de 15 años en el mundo del arte, Ana ha curado exposiciones en museos de todo el mundo.',
  },
  {
    name: 'Roberto Sánchez',
    role: 'Curador Principal',
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    bio: 'Especialista en arte contemporáneo latinoamericano con maestría en Historia del Arte.',
  },
  {
    name: 'Carmen López',
    role: 'Relaciones con Artistas',
    img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80',
    bio: 'Apasionada por conectar artistas emergentes con coleccionistas que comparten su visión.',
  },
]

function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-24">
        <p className="text-amber-400 text-sm font-medium tracking-widest uppercase mb-4">Nuestra Historia</p>
        <h1 className="text-5xl font-bold text-white mb-6">
          Arte que transforma{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-amber-500">
            espacios y vidas
          </span>
        </h1>
        <p className="text-white/50 text-xl leading-relaxed">
          ArteGalería nació en 2015 con una misión clara: democratizar el acceso al arte original y crear un puente directo entre artistas talentosos y quienes buscan llevar belleza auténtica a sus espacios.
        </p>
      </div>

      {/* Story */}
      <div className="grid md:grid-cols-2 gap-16 items-center mb-28">
        <div className="relative">
          <div className="rounded-3xl overflow-hidden aspect-[4/3]">
            <img
              src="https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=800&q=80"
              alt="Galería de arte"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 w-48 h-48 rounded-2xl overflow-hidden border-4 border-[#080810] hidden md:block">
            <img
              src="https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=400&q=80"
              alt="Detalle de obra"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div>
          <h2 className="text-3xl font-bold text-white mb-6">
            Una galería construida con pasión
          </h2>
          <div className="space-y-5 text-white/50 leading-relaxed">
            <p>
              Comenzamos como una pequeña galería física en el corazón de Bogotá, donde artistas locales podían exponer sus obras y conectar directamente con coleccionistas. La respuesta fue inmediata y abrumadoramente positiva.
            </p>
            <p>
              En 2018, expandimos nuestra presencia al mundo digital, llevando estas conexiones únicas a coleccionistas en toda Latinoamérica y España. Hoy representamos a más de 120 artistas y hemos facilitado más de 1,200 ventas de obras originales.
            </p>
            <p>
              Creemos que el arte original no debería ser un privilegio exclusivo. Cada obra que ofrecemos viene con un certificado de autenticidad y la historia personal del artista, porque detrás de cada pincelada hay una historia que merece ser contada.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 mt-8 px-6 py-3 bg-amber-400 hover:bg-amber-300 text-black font-semibold rounded-xl transition-all"
          >
            Habla con nosotros
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      {/* Values */}
      <div className="mb-28">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white">Nuestros Valores</h2>
        </div>
        <div className="grid md:grid-cols-4 gap-6">
          {[
            { icon: Heart, title: 'Pasión', desc: 'El amor por el arte guía cada decisión que tomamos.' },
            { icon: Award, title: 'Autenticidad', desc: 'Solo trabajamos con obras originales con trazabilidad verificada.' },
            { icon: Users, title: 'Comunidad', desc: 'Construimos puentes entre artistas y amantes del arte.' },
            { icon: Globe, title: 'Alcance', desc: 'Llevamos arte latinoamericano al mundo entero.' },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="p-6 rounded-2xl bg-white/3 border border-white/8 hover:border-amber-400/20 text-center transition-colors">
              <div className="w-12 h-12 rounded-xl bg-amber-400/10 flex items-center justify-center mx-auto mb-4">
                <Icon size={22} className="text-amber-400" />
              </div>
              <h3 className="font-semibold text-white mb-2">{title}</h3>
              <p className="text-sm text-white/40 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Team */}
      <div className="mb-28">
        <div className="text-center mb-12">
          <p className="text-amber-400 text-sm font-medium tracking-widest uppercase mb-3">Las personas detrás</p>
          <h2 className="text-3xl font-bold text-white">Nuestro Equipo</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {team.map(({ name, role, img, bio }) => (
            <div key={name} className="rounded-2xl bg-[#0f0f1a] border border-white/8 overflow-hidden hover:border-amber-400/20 transition-colors">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={img} alt={name} className="w-full h-full object-cover" />
              </div>
              <div className="p-6">
                <h3 className="font-bold text-white text-lg">{name}</h3>
                <p className="text-amber-400 text-sm mb-3">{role}</p>
                <p className="text-white/40 text-sm leading-relaxed">{bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="rounded-3xl bg-gradient-to-r from-amber-500/10 to-amber-800/5 border border-amber-400/15 p-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: '9+', label: 'Años de experiencia' },
            { value: '120+', label: 'Artistas representados' },
            { value: '500+', label: 'Obras disponibles' },
            { value: '1,200+', label: 'Obras vendidas' },
          ].map(({ value, label }) => (
            <div key={label}>
              <div className="text-4xl font-bold text-amber-400 mb-2">{value}</div>
              <div className="text-white/40 text-sm">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
