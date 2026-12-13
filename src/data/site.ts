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

// Sección Demos (pedido 005). Dos por servicio. Las capturas salen de los diseños aprobados;
// se cambian por las reales cuando cada demo se publique. url vacía = "Próximamente".
type Demo = {
  servicio: string; nombre: string; rubro: string; pregunta: string; resuelve: string;
  url: string; captura: string; alt: string;
  // La otra cara: lo que ve el dueño o el que trabaja en la calle. Se muestra con dos pestañas.
  otra?: { etiquetaCliente: string; etiqueta: string; captura: string; alt: string; url: string; abrir: string };
};

export const demos: Demo[] = [
  {
    servicio: 'Landings',
    nombre: 'Altos del Pedemonte',
    rubro: 'Loteo en Godoy Cruz',
    pregunta: '¿Qué lotes quedan y cuánto queda la cuota?',
    resuelve: 'Un mapa con los lotes libres y la cuota de cada uno. El dueño marca los vendidos desde el celular y nadie pregunta dos veces.',
    url: 'https://demos-landings-mu.vercel.app',
    captura: '/demos/loteo.webp',
    alt: 'Landing del loteo Altos del Pedemonte con el mapa de lotes libres',
  },
  {
    servicio: 'Landings',
    nombre: 'Marcos Romo',
    rubro: 'Fotógrafo en Mendoza',
    pregunta: '¿Tenés fotos de casamientos para ver?',
    resuelve: 'Un portfolio con una cámara 3D que te lleva a cada tipo de trabajo y termina en un pedido de sesión por WhatsApp.',
    url: 'https://demo-marcos-romo-vinea-data.vercel.app',
    captura: '/demos/marcos.webp',
    alt: 'Portada del portfolio de Marcos Romo con una cámara de fotos en 3D',
  },
  {
    servicio: 'Suscripciones',
    nombre: 'Pulso Gym',
    rubro: 'Gimnasio',
    pregunta: 'Profe, ¿hay lugar en spinning a las 18?',
    resuelve: 'Los socios ven los cupos y reservan la clase en dos toques. La cuota se paga online y el dueño ve quién debe.',
    url: 'https://demo-pulso-gym-vinea-data.vercel.app',
    captura: '/demos/gimnasio.webp',
    alt: 'Web del gimnasio Pulso con las clases de hoy y los cupos libres',
    otra: {
      etiquetaCliente: 'Lo que ve el socio',
      etiqueta: 'Lo que ves vos',
      captura: '/demos/gimnasio-dueno.webp',
      url: 'https://demo-pulso-gym-vinea-data.vercel.app/panel',
      abrir: 'Abrir el panel del dueño',
      alt: 'Panel del dueño de Pulso Gym con los socios a cobrar, las clases de hoy con su cupo y lo cobrado por semana',
    },
  },
  {
    servicio: 'Suscripciones',
    nombre: 'Nodo',
    rubro: 'Coworking',
    pregunta: '¿Está libre la sala grande el jueves a la tarde?',
    resuelve: 'Las salas libres de hoy a la vista. Reservás por hora, pagás en el momento y dos personas nunca agarran la misma sala.',
    url: 'https://demo-coworking-nodo-vinea-data.vercel.app',
    captura: '/demos/coworking.webp',
    alt: 'Web del coworking Nodo con la grilla de salas libres de hoy',
    otra: {
      etiquetaCliente: 'Lo que ve el que reserva',
      etiqueta: 'Lo que ves vos',
      captura: '/demos/coworking-dueno.webp',
      url: 'https://demo-coworking-nodo-vinea-data.vercel.app/panel',
      abrir: 'Abrir el panel del dueño',
      alt: 'Panel del dueño de Nodo con las salas de hoy y las reservas que esperan el pago',
    },
  },
  {
    servicio: 'Paneles',
    nombre: 'Distribuidora Andina',
    rubro: 'Distribuidora de alimentos',
    pregunta: '¿Por dónde anda el camión con mi pedido?',
    resuelve: 'Un mapa con los camiones moviéndose, los pedidos del día y el stock. Sabés dónde está cada entrega sin llamar al chofer.',
    url: 'https://demo-distribuidora-andina-vinea-data.vercel.app',
    captura: '/demos/distribuidora.webp',
    alt: 'Panel de la Distribuidora Andina con el mapa de camiones y los pedidos del día',
    otra: {
      etiquetaCliente: 'La oficina',
      etiqueta: 'El celu del chofer',
      captura: '/demos/distribuidora-chofer.webp',
      url: 'https://demo-distribuidora-andina-vinea-data.vercel.app/chofer',
      abrir: 'Abrir el celu del chofer',
      alt: 'Tres pantallas del celular del chofer de Distribuidora Andina: la ruta del día, qué cobrar y el botón Entregado',
    },
  },
  {
    servicio: 'Paneles',
    nombre: 'Piedra Alta',
    rubro: 'Proveedor minero',
    pregunta: '¿A quién se le vence el apto médico este mes?',
    resuelve: 'Los papeles de la gente y de los camiones, ordenados por fecha de vencimiento. Nadie rebota en la barrera de la mina.',
    url: 'https://demo-piedra-alta-vinea-data.vercel.app',
    captura: '/demos/minero.webp',
    alt: 'Panel de Piedra Alta con los vencimientos de papeles en forma de pozo',
    otra: {
      etiquetaCliente: 'La oficina',
      etiqueta: 'El celu del guardia',
      captura: '/demos/minero-guardia.webp',
      url: 'https://demo-piedra-alta-vinea-data.vercel.app/guardia',
      abrir: 'Abrir el celu del guardia',
      alt: 'Tres pantallas del celular del guardia de Piedra Alta: busca por patente o DNI y le sale si entra, entra con aviso o no entra',
    },
  },
  {
    servicio: 'Automatizaciones',
    nombre: 'Don Bruno',
    rubro: 'Barbería',
    pregunta: 'Perdón, me olvidé del turno de hoy.',
    resuelve: 'Un día antes y dos horas antes le llega un WhatsApp al cliente. Responde 1 para confirmar o 2 para cancelar, y si cancela el hueco se ofrece solo a la lista de espera.',
    url: 'https://demo-recordatorio-turnos-vinea-data.vercel.app',
    captura: '/demos/turnos.webp',
    alt: 'Agenda de mañana de la barbería Don Bruno al lado de un chat de WhatsApp que confirma un turno',
  },
  {
    servicio: 'Automatizaciones',
    nombre: 'Aviso de stock bajo',
    rubro: 'Distribuidora',
    pregunta: 'Se terminó el aceite y nadie avisó.',
    resuelve: 'Cuando un producto baja del mínimo te llega un aviso, con el pedido al proveedor ya armado para mandarlo con un sí.',
    url: 'https://demo-aviso-stock-vinea-data.vercel.app',
    captura: '/demos/stock.webp',
    alt: 'Productos bajo el mínimo de la Distribuidora Andina al lado de un chat de WhatsApp que arma el pedido',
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

