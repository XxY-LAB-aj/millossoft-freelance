import type { ImageMetadata } from 'astro';
import bankflow from '../assets/bankflow.webp';
import maxihabana from '../assets/maxihabana.webp';
import voypati from '../assets/voypati.webp';

export type Project = {
  slug: string;
  name: string;
  year: string;
  kind: 'proyecto' | 'demo';
  summary: string;
  image: { src: ImageMetadata; alt: string };
  /** Quién lo hizo y dónde: nada de presentar trabajo ajeno como encargo de Millossoft. */
  credit: string;
  tone: string;
  problem: string;
  solution: string;
  features: string[];
  stack: string[];
  url: string;
};

export const projects: Project[] = [
  {
    slug: 'voypati',
    tone: '#f2845c',
    name: 'Voy Pa Ti',
    year: '2026',
    kind: 'proyecto',
    summary: 'Tienda en línea, taxi y envíos en una sola plataforma, con paneles internos y apps móviles.',
    image: { src: voypati, alt: 'Ilustración de un taxi de Voy Pa Ti junto a una calle de tiendas y un mapa de entregas' },
    credit: 'Andy Torres, desarrollo full stack y despliegue, dentro del equipo de Voy Pa Ti.',
    problem: 'Pedidos, combos, devoluciones y precios en USD y CUP tenían que cuadrar entre la tienda, los paneles internos y la app móvil.',
    solution: 'Los totales y las reglas de cobro viven en el servidor. Web, paneles y app consultan la misma fuente, así que todos ven el mismo precio.',
    features: [
      'Catálogo con categorías, colecciones y combos',
      'Compra con carrito persistente y precios en USD y CUP',
      'Paneles para pedidos, productos, precios, almacén y caja',
      'Taxi y envíos dentro de la misma plataforma',
      'Apps de cliente y conductor, y punto de venta interno',
    ],
    stack: ['Django', 'Astro', 'React', 'Next.js', 'Flutter', 'Docker'],
    url: 'https://voypati.com/',
  },
  {
    slug: 'maxihabana',
    tone: '#bde3dd',
    name: 'MaxiHabana',
    year: '2026',
    kind: 'proyecto',
    summary: 'Supermercado en línea para La Habana, con entrega según provincia y municipio.',
    image: { src: maxihabana, alt: 'Catálogo de MaxiHabana con filtros por departamento y precio' },
    credit: 'Andy Torres, desarrollo full stack, en Jade Technology Group.',
    problem: 'Alguien con una conexión lenta tenía que encontrar lo que busca, saber si llega a su municipio y pagar sin perderse.',
    solution: 'La ubicación decide desde el principio qué se muestra, y cada vista se construye para pesar lo menos posible.',
    features: [
      'Búsqueda, categorías, destacados y ofertas',
      'Disponibilidad y entrega por provincia y municipio',
      'Carrito persistente y pago',
      'Cuentas de usuario con seguimiento de pedidos',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Nest.js', 'Tailwind CSS'],
    url: 'https://www.maxihabana.com/',
  },
  {
    slug: 'bankflow',
    tone: '#7cc4de',
    name: 'BankFlow',
    year: '2025',
    kind: 'demo',
    summary: 'Simulador de banca: cuentas, ingresos, retiros e historial por usuario.',
    image: { src: bankflow, alt: 'Resumen de BankFlow con saldos por moneda y lista de cuentas de prueba' },
    credit: 'Andy Torres, desarrollo completo. Es una prueba técnica con datos ficticios, no un encargo.',
    problem: 'Practicar lo delicado del dinero: qué pasa si una operación falla a mitad de camino y cómo se le explica al usuario.',
    solution: 'Cada operación conoce su propio estado y sus errores, y la pantalla siempre dice qué ha ocurrido.',
    features: ['Apertura de cuentas', 'Ingresos y retiros con validación inmediata', 'Historial por usuario'],
    stack: ['React', 'TypeScript', 'Tailwind CSS'],
    url: 'https://prueba-tecnica-frontend-simulacion.vercel.app/',
  },
];

export const findProject = (slug?: string) => projects.find((p) => p.slug === slug);
