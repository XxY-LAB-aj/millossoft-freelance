export type Service = {
  id: 'pos' | 'erp' | 'crm' | 'web';
  hour: string;
  name: string;
  title: string;
  body: string;
  includes: string[];
  /** Proyecto real donde se ve este tipo de trabajo. */
  project?: string;
  tone: 'light' | 'dark';
};

export const services: Service[] = [
  {
    id: 'pos',
    hour: '8:00',
    name: 'Punto de venta',
    title: 'Abres y empiezas a cobrar',
    body: 'Una caja rápida, hecha para cómo vendes tú. Cada venta queda registrada y descuenta del almacén al momento.',
    includes: ['Cobro en varias monedas', 'Turnos y cierre de caja', 'Tickets y devoluciones'],
    project: 'voypati',
    tone: 'light',
  },
  {
    id: 'erp',
    hour: '11:00',
    name: 'ERP e inventario',
    title: 'Sabes qué hay y qué falta',
    body: 'Compras, almacén, precios y ventas en un solo sistema. Dejas de cuadrar hojas de cálculo a fin de mes.',
    includes: ['Entradas, salidas y ajustes', 'Proveedores y compras', 'Permisos para cada empleado'],
    project: 'voypati',
    tone: 'light',
  },
  {
    id: 'crm',
    hour: '16:00',
    name: 'CRM',
    title: 'Ningún cliente se queda sin respuesta',
    body: 'Cada cliente con su historial: qué pidió, qué se le prometió y a quién le toca llamarlo.',
    includes: ['Fichas e historial de clientes', 'Seguimiento de oportunidades', 'Avisos y tareas del equipo'],
    project: 'netsy-ai',
    tone: 'light',
  },
  {
    id: 'web',
    hour: '23:00',
    name: 'Webs y tiendas a medida',
    title: 'Cierras, y la web sigue vendiendo',
    body: 'Páginas, tiendas en línea y aplicaciones conectadas con tu negocio, que cargan rápido hasta con mala conexión.',
    includes: ['Catálogo, carrito y pedidos', 'Paneles de administración', 'Dominio y puesta en marcha'],
    project: 'maxihabana',
    tone: 'dark',
  },
];
