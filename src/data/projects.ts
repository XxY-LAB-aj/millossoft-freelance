import type { ImageMetadata } from 'astro';
import maxihabana from '../assets/maxihabana.webp';
import netsy from '../assets/netsy.webp';
import salon from '../assets/salon.webp';
import voypati from '../assets/voypati.webp';

export type Project = {
  slug: string;
  name: string;
  year?: string;
  summary: string;
  image: { src: ImageMetadata; alt: string };
  /** Quién lo hizo y dónde: nada de presentar trabajo ajeno como encargo de Millossoft. */
  credit?: string;
  tone: string;
  problem: string;
  solution: string;
  features: string[];
  stack?: string[];
  /** Sin enlace público, la página no muestra el botón. */
  url?: string;
};

export const projects: Project[] = [
  {
    slug: 'maxihabana',
    tone: '#bde3dd',
    name: 'MaxiHabana',
    year: '2026',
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
    slug: 'voypati',
    tone: '#f2845c',
    name: 'Voy Pa Ti',
    year: '2026',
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
    slug: 'salon-ryal',
    tone: '#f9d35b',
    name: 'RYAL Salón de Belleza',
    year: '2025',
    summary: 'Web de un salón con reserva de citas y panel para llevar servicios, productos, equipo y promociones.',
    image: { src: salon, alt: 'Portada de RYAL Salón de Belleza con botones para reservar cita y ver trabajos' },
    credit: 'Andy Torres, desarrollo full stack.',
    problem: 'Un salón necesita que sus clientes vean qué horas quedan libres y reserven solos, sin que dos personas acaben en el mismo turno.',
    solution: 'La web solo ofrece las horas disponibles de cada servicio, calcula cuándo termina la cita según su duración y no deja reservar en el pasado.',
    features: [
      'Reserva de citas con horas disponibles',
      'Servicios, productos, promociones y galería de trabajos',
      'Reseñas de clientes',
      'Registro e inicio de sesión',
      'Panel para gestionar citas, usuarios, trabajadores y contenido',
    ],
    stack: ['React', 'Django', 'Tailwind CSS'],
  },
  {
    slug: 'netsy-ai',
    tone: '#7cc4de',
    name: 'Netsy AI',
    summary: 'Inteligencia artificial que atiende a los clientes de una empresa por WhatsApp y por la web.',
    image: { src: netsy, alt: 'Portada de Netsy AI: Automatiza ventas y atención al cliente con IA por WhatsApp y web' },
    problem: 'A una empresa le escriben a todas horas por WhatsApp y por la web, y lo que no se contesta a tiempo se pierde.',
    solution: 'Netsy AI responde las consultas, distingue las oportunidades de venta y puede gestionar citas o presupuestos según cómo trabaje cada negocio.',
    features: [
      'Respuesta a consultas por WhatsApp y web',
      'Cualificación de oportunidades de venta',
      'Gestión de citas y presupuestos según el negocio',
    ],
    url: 'https://netsy.ai/',
  },
];

export const findProject = (slug?: string) => projects.find((p) => p.slug === slug);
