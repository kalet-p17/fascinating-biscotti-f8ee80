export interface Product {
  id: number
  name: string
  artist: string
  image: string
  description: string
  shortDescription: string
  price: number
  category: string
  year: number
  dimensions: string
  technique: string
  inStock: boolean
}

const products: Array<Product> = [
  {
    id: 1,
    name: 'Amanecer Dorado',
    artist: 'Elena Vásquez',
    image: 'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=800&q=80',
    description:
      'Una obra maestra que captura la luz del amanecer sobre las montañas, con tonos dorados y naranjas que evocan la calidez del inicio de un nuevo día. Pintada con óleo sobre lienzo, esta pieza refleja años de maestría técnica y una profunda conexión con la naturaleza.',
    shortDescription: 'Óleo sobre lienzo que captura la majestuosidad del amanecer andino.',
    price: 2800,
    category: 'Paisaje',
    year: 2023,
    dimensions: '120 × 90 cm',
    technique: 'Óleo sobre lienzo',
    inStock: true,
  },
  {
    id: 2,
    name: 'Geometría del Alma',
    artist: 'Carlos Medrano',
    image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&q=80',
    description:
      'Una exploración abstracta de la geometría como lenguaje universal del espíritu humano. Las formas se superponen y dialogan creando una composición dinámica que invita a la contemplación.',
    shortDescription: 'Composición abstracta en acrílico con formas geométricas superpuestas.',
    price: 1950,
    category: 'Abstracto',
    year: 2022,
    dimensions: '100 × 100 cm',
    technique: 'Acrílico sobre lienzo',
    inStock: true,
  },
  {
    id: 3,
    name: 'Mar Eterno',
    artist: 'Sofía Restrepo',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
    description:
      'El mar como metáfora de la eternidad. Olas que se suceden sin fin, capturadas en un instante de perfecta armonía entre fuerza y delicadeza. Una obra que trae la calma del océano a cualquier espacio.',
    shortDescription: 'Seascape impresionista con texturas oceánicas vibrantes.',
    price: 3400,
    category: 'Marina',
    year: 2023,
    dimensions: '150 × 80 cm',
    technique: 'Óleo sobre lienzo',
    inStock: true,
  },
  {
    id: 4,
    name: 'Retrato de Silencio',
    artist: 'Andrés Molina',
    image: 'https://images.unsplash.com/photo-1574182245530-967d9b3831af?w=800&q=80',
    description:
      'Un retrato íntimo que captura la esencia del silencio y la introspección. La figura emerge de la sombra con una presencia poderosa y serena, invitando al espectador a reflexionar sobre su propia interioridad.',
    shortDescription: 'Retrato expresionista en técnica mixta con alto impacto emocional.',
    price: 4200,
    category: 'Retrato',
    year: 2024,
    dimensions: '80 × 100 cm',
    technique: 'Técnica mixta sobre madera',
    inStock: true,
  },
  {
    id: 5,
    name: 'Floresta Encantada',
    artist: 'Valentina Cruz',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    description:
      'Un bosque imaginario donde la luz se filtra entre árboles ancestrales, creando un ambiente mágico y misterioso. Los colores vibrantes y la pincelada expresiva dan vida a un mundo fantástico.',
    shortDescription: 'Bosque fantástico en acuarela con paleta vibrante y luminosa.',
    price: 2100,
    category: 'Naturaleza',
    year: 2023,
    dimensions: '70 × 100 cm',
    technique: 'Acuarela sobre papel de algodón',
    inStock: true,
  },
  {
    id: 6,
    name: 'Ciudad de Luz',
    artist: 'Marco Herrera',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80',
    description:
      'Una visión nocturna de la ciudad moderna donde las luces artificiales crean una nueva aurora urbana. El dinamismo de la vida contemporánea capturado con una sensibilidad poética única.',
    shortDescription: 'Paisaje urbano nocturno con juegos de luz y sombra fascinantes.',
    price: 2650,
    category: 'Urbano',
    year: 2022,
    dimensions: '130 × 70 cm',
    technique: 'Acrílico y óleo sobre lienzo',
    inStock: true,
  },
  {
    id: 7,
    name: 'Danza de Colores',
    artist: 'Isabella Ramos',
    image: 'https://images.unsplash.com/photo-1549490349-8643362247b5?w=800&q=80',
    description:
      'Una explosión de color y movimiento que celebra la alegría pura de la existencia. Inspirada en la música y la danza, esta obra transmite una energía vital irresistible.',
    shortDescription: 'Abstracción colorista inspirada en el ritmo y el movimiento.',
    price: 1750,
    category: 'Abstracto',
    year: 2024,
    dimensions: '90 × 90 cm',
    technique: 'Acrílico sobre lienzo',
    inStock: true,
  },
  {
    id: 8,
    name: 'Horizonte Infinito',
    artist: 'Luis Quintero',
    image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=800&q=80',
    description:
      'La línea del horizonte como símbolo de lo infinito y lo posible. Una composición minimalista de gran impacto visual donde cielo y tierra se encuentran en perfecta armonía.',
    shortDescription: 'Paisaje minimalista de gran formato con efecto visual impactante.',
    price: 3100,
    category: 'Paisaje',
    year: 2023,
    dimensions: '180 × 60 cm',
    technique: 'Óleo sobre lienzo',
    inStock: false,
  },
]

export default products
