// Datos de contacto y contenido editable en un solo lugar.
// Solo datos reales: si un dato no está confirmado, queda vacío y la web no lo muestra.

export const contacto = {
  // Número en formato internacional, sin + ni espacios.
  whatsapp: '5492614179824',
  // Cómo se lee el número en la página.
  whatsappVisible: '+54 9 261 4179824',
  mensajeWhatsapp: 'Hola VineaData, quiero consultar por un proyecto.',
  // Mail de contacto (confirmado por Emanuel).
  email: 'vineadata@gmail.com',
  // Vacío hasta confirmar la cuenta.
  instagram: '',
  ciudad: 'Mendoza, Argentina',
};

export const whatsappUrl = `https://wa.me/${contacto.whatsapp}?text=${encodeURIComponent(contacto.mensajeWhatsapp)}`;

export const servicios = [
  {
    titulo: 'Landing pages de alta conversión',
    texto: 'Una página rápida, pensada para el celular, que convierte visitas en consultas por WhatsApp.',
    patron: [5, 6, 7, 8, 9],
  },
  {
    titulo: 'Webs con suscripciones',
    texto: 'Socios, planes, cobro recurrente y agenda en un solo lugar, con panel de autogestión.',
    patron: [1, 2, 3, 9, 13, 12, 11, 5],
  },
  {
    titulo: 'Paneles de operaciones',
    texto: 'Pedidos, stock y clientes en un sistema simple, sin el costo ni la complejidad de un ERP.',
    patron: [10, 11, 6, 12, 7, 2, 13, 8, 14, 9, 4],
  },
  {
    titulo: 'Automatizaciones e integraciones',
    texto: 'Bots, avisos automáticos y sistemas conectados entre sí, que trabajan solos.',
    patron: [0, 6, 12, 8, 4],
  },
];

export const pasos = [
  { titulo: 'Charla de descubrimiento', texto: 'Una reunión para entender cómo funciona tu negocio, no solo lo que pedís.' },
  { titulo: 'Presupuesto con datos', texto: 'Dividimos el proyecto en tareas y simulamos miles de escenarios de plazo. Te damos un precio cerrado y una fecha realista.' },
  { titulo: 'Construcción sobre bloques probados', texto: 'Reutilizamos piezas que ya funcionan (usuarios, pagos, paneles) y diseñamos el resto a tu medida.' },
  { titulo: 'Entrega y soporte', texto: 'Probás todo antes de publicar. Después, un abono mensual cubre hosting, copias de seguridad y cambios menores.' },
];

export const casos = [
  {
    nombre: 'Sprinters',
    tag: 'Inscripciones y cobro de eventos',
    texto: 'Social run club. Inscripción online a carreras y salidas, cobro de la entrada y panel para gestionar cada evento.',
    url: 'https://sprinters-nu.vercel.app/',
    imagen: '', // TODO: poner captura en /public/casos/sprinters.webp y escribir '/casos/sprinters.webp'
  },
  {
    nombre: 'Marcos Romo',
    tag: 'Landing de alta conversión',
    texto: 'Página para captar prospectos y llevarlos directo a una conversación.',
    url: '', // TODO
    imagen: '', // TODO
  },
];

export const equipo = [
  {
    nombre: 'Nicolás Farina',
    rol: 'Co-founder · Procesos y clientes',
    texto: 'Ingeniero industrial. Antes de escribir una línea de código, mira cómo trabaja tu negocio y dónde se pierde tiempo. Diseña las pantallas y es tu contacto durante todo el proyecto.',
    tags: ['Lean', 'Procesos', 'UI/UX', 'Pruebas de aceptación'],
    foto: '', // TODO: /public/equipo/nico.webp
  },
  {
    nombre: 'Emanuel',
    rol: 'Co-founder · Arquitectura y desarrollo',
    texto: 'Desarrollador full-stack. Arma la arquitectura, las bases de datos, los pagos y las integraciones, y se encarga de que todo siga funcionando después de la entrega.',
    tags: ['Supabase', 'React', 'APIs y webhooks', 'Pagos'],
    foto: '', // TODO: /public/equipo/ema.webp
  },
];

export const principios = [
  { titulo: 'Primero el proceso', texto: 'Ordenamos cómo trabajás antes de automatizarlo. Así el software resuelve el problema de verdad.' },
  { titulo: 'Precio cerrado, con datos', texto: 'Sabés cuánto cuesta y cuándo está antes de arrancar.' },
  { titulo: 'Bloques probados', texto: 'Lo que ya funciona se reutiliza; lo tuyo se diseña a tu medida.' },
];

export const demos = [
  {
    servicio: 'Landings',
    nombre: 'Loteo',
    rubro: 'Desarrollos inmobiliarios',
    pregunta: '¿Puedo ver los lotes disponibles y financiar sin banco?',
    resuelve: 'Muestra disponibilidad, ubicación y opciones de pago para que cada persona pueda elegir y consultar por un lote.',
    url: 'https://demos-landings-mu.vercel.app',
    captura: '/demos/loteo.webp',
  },
  {
    servicio: 'Landings',
    nombre: 'Marcos Romo',
    rubro: 'Fotografía de eventos',
    pregunta: '¿Cómo muestro mi trabajo para que me elijan?',
    resuelve: 'Presenta el portfolio, el estilo y la propuesta del fotógrafo en una página clara para recibir consultas.',
    url: '',
    captura: '/demos/marcos-romo.webp',
  },
  {
    servicio: 'Suscripciones',
    nombre: 'Pulso Gym',
    rubro: 'Gimnasio',
    pregunta: '¿Puedo ordenar socios, planes y pagos en un mismo lugar?',
    resuelve: 'Reúne membresías, cobros y seguimiento de socios para que el gimnasio gestione su actividad diaria.',
    url: '',
    captura: '/demos/pulso-gym.webp',
  },
  {
    servicio: 'Suscripciones',
    nombre: 'Coworking Nodo',
    rubro: 'Espacios de trabajo',
    pregunta: '¿Cómo organizo las reservas y membresías del espacio?',
    resuelve: 'Centraliza planes, puestos y reservas de salas para simplificar la operación de un coworking.',
    url: '',
    captura: '/demos/coworking-nodo.webp',
  },
  {
    servicio: 'Paneles',
    nombre: 'Distribuidora Andina',
    rubro: 'Distribución mayorista',
    pregunta: '¿Cómo sigo los pedidos y el stock sin planillas separadas?',
    resuelve: 'Ordena productos, pedidos y movimientos para que el equipo tenga una vista común de la operación.',
    url: '',
    captura: '/demos/distribuidora-andina.webp',
  },
  {
    servicio: 'Paneles',
    nombre: 'Piedra Alta',
    rubro: 'Minería',
    pregunta: '¿Cómo veo el estado de la operación y sus equipos?',
    resuelve: 'Agrupa indicadores y alertas operativas para consultar el estado de equipos y tareas desde un panel.',
    url: '',
    captura: '/demos/piedra-alta.webp',
  },
  {
    servicio: 'Automatizaciones',
    nombre: 'Aviso de stock',
    rubro: 'Distribución mayorista',
    pregunta: '¿Y si me avisan antes de quedarme sin productos?',
    resuelve: 'Controla mínimos y prepara un aviso simulado para responder y armar un pedido al proveedor.',
    url: '',
    captura: '/demos/aviso-stock.webp',
  },
  {
    servicio: 'Automatizaciones',
    nombre: 'Don Bruno',
    rubro: 'Barbería',
    pregunta: '¿Cómo evito huecos cuando alguien cancela un turno?',
    resuelve: 'Envía recordatorios simulados y ofrece los turnos liberados a una lista de espera.',
    url: '',
    captura: '/demos/don-bruno.webp',
  },
];

