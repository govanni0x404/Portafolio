export const projects = [
  {
    id: 'fogon',
    title: 'Fogón (Sistema para Restaurantes)',
    description:
      'Sistema web para administrar restaurantes: plano de mesas, pedidos, pantalla de cocina, caja, inventario y reportes. Es multiempresa: cada restaurante tiene su propia base de datos, separada de las demás.',
    tags: ['Laravel', 'PHP', 'React', 'PostgreSQL', 'Redis', 'Docker'],
    link: '',
    repo: '',
    images: [
      { src: '/projects/fogon-mesas.jpg', alt: 'Plano del salón con mesas disponibles y ocupadas' },
      { src: '/projects/fogon-dashboard.jpg', alt: 'Gráficos de ventas por día, por hora y por forma de pago' },
      { src: '/projects/fogon-cocina.jpg', alt: 'Pantalla de cocina con comandas pendientes, en preparación y listas' },
      { src: '/projects/fogon-reportes.jpg', alt: 'Reporte de ventas del mes' },
    ],
    status: 'En desarrollo',
  },
  {
    id: 'kexi',
    title: 'Kexi (Inventario y Ventas de escritorio)',
    description:
      'Programa de escritorio para negocios de barrio, compatible desde Windows 7 hasta Windows 11: caja con lector de código de barras y atajos de teclado, control de stock y reportes de ventas.',
    tags: ['C#', '.NET Framework', 'WinForms', 'Firebird'],
    link: '',
    repo: 'https://github.com/govanni0x404/sistema-Inventario-Kexi',
    images: [
      { src: '/projects/kexi-venta.jpg', alt: 'Caja con los productos de una venta y el total' },
      { src: '/projects/kexi-inicio.jpg', alt: 'Pantalla de inicio de Kexi' },
      { src: '/projects/kexi-productos.jpg', alt: 'Listado de productos' },
      { src: '/projects/kexi-reportes.jpg', alt: 'Reportes de ventas' },
    ],
  },
  {
    id: 'agenda-barberia',
    title: 'Agenda Barbería',
    description:
      'Aplicación web pensada para el celular: el cliente reserva su hora desde un link eligiendo barbero, servicio y horario disponible, y el barbero ve su agenda del día, lo que lleva ganado y sus citas pendientes.',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'PostgreSQL'],
    link: '',
    repo: '',
    images: [
      { src: '/projects/barberia-app.jpg', alt: 'Reserva de hora del cliente y agenda del día del barbero' },
      { src: '/projects/barberia-ajustes.jpg', alt: 'Ajustes de servicios, precios y horario de trabajo' },
    ],
    status: 'En desarrollo',
  },
  {
    id: 'vitrina-digital',
    title: 'Vitrina Digital',
    description:
      'Catálogo de sitios web de ejemplo para negocios locales (ferretería, minimarket, boutique, floristería y peluquería), adaptados a cada rubro, listos para personalizar y con contacto directo por WhatsApp.',
    tags: ['HTML5', 'CSS3', 'JavaScript'],
    link: '',
    repo: 'https://github.com/govanni0x404/Vitrina-Digital',
    images: [
      { src: '/projects/vitrina-inicio.jpg', alt: 'Página principal de Vitrina Digital' },
      { src: '/projects/vitrina-floristeria.jpg', alt: 'Sitio de ejemplo para una floristería' },
      { src: '/projects/vitrina-boutique.jpg', alt: 'Sitio de ejemplo para una boutique' },
      { src: '/projects/vitrina-ferreteria.jpg', alt: 'Sitio de ejemplo para una ferretería' },
    ],
  },
  {
    id: 'integracion-maquinas-pos',
    title: 'Integración Máquinas POS',
    description:
      'Sistema en Python que conecta un punto de venta con las máquinas de pago (Mercado Pago, Transbank, Getnet): al cobrar, envía el monto directo a la máquina para así no digitar el monto a mano.',
    tags: ['Python', 'APIFlask', 'Mercado Pago', 'Transbank', 'Getnet'],
    link: '',
    repo: 'https://github.com/govanni0x404/Integracion_Maquinas_Pos',
    images: [
      { src: '/projects/integracion-pos-flujo.svg', alt: 'Diagrama animado: la caja envía el monto a la API y la máquina de pago lo cobra' },
    ],
  },
  {
    id: 'label-app',
    title: 'LabelApp',
    description:
      'App móvil que usa la conexión Bluetooth de una impresora térmica portátil para imprimir etiquetas y tickets, con diferentes atributos, además de contar con código QR, todo desde el celular.',
    tags: ['React Native', 'Expo', 'Bluetooth', 'Supabase'],
    link: '',
    repo: 'https://github.com/govanni0x404/LabelApp',
    images: [
      { src: '/projects/labelapp-app.jpg', alt: 'Historial de etiquetas, menú principal y vista previa de impresión con código QR' },
    ],
  },
  {
    id: 'api-patentes',
    title: 'API Patentes',
    description:
      'API desarrollada en Python, la cual recibe la patente de un vehículo y entrega los datos de dicha patente (marca, modelo, año), todo obtenido automáticamente desde sitios públicos.',
    tags: ['Python', 'Web Scraping', 'API'],
    link: '',
    repo: 'https://github.com/govanni0x404/Api_Patentes',
    images: [
      { src: '/projects/api-patentes-flujo.svg', alt: 'Diagrama animado: patente o foto, web scraping y respuesta JSON con los datos del vehículo' },
    ],
  },
  {
    id: 'sistema-inventario',
    title: 'Sistema de Inventario y Ventas (POS)',
    description:
      'Sistema de administración para tiendas: control de stock, clientes y proveedores, con caja de ventas integrada, que ayuda con el descuento de inventario automáticamente en cada venta.',
    tags: ['React', 'Node.js', 'Express', 'Prisma', 'PostgreSQL'],
    link: '',
    repo: 'https://github.com/govanni0x404/Sistema-Inventario',
    images: [
      { src: '/projects/inventario-dashboard.jpg', alt: 'Dashboard con ventas de los últimos 30 días y formas de pago' },
      { src: '/projects/inventario-caja.jpg', alt: 'Caja con una venta en curso y sus formas de pago' },
      { src: '/projects/inventario-reposicion.jpg', alt: 'Existencias por bodega, stock mínimo y valor del inventario' },
      { src: '/projects/inventario-reportes.jpg', alt: 'Reportes de gestión con la evolución de las ventas' },
    ],
  },
  {
    id: 'data-shopy',
    title: 'DataShopy',
    description:
      'App móvil que funciona como directorio de comercios: ofrece y muestra locales cercanos, además de sus promociones vigentes, para encontrar mejores ofertas sin recorrer muchas tiendas.',
    tags: ['React Native', 'Expo', 'Supabase', 'SQLite'],
    link: '',
    repo: 'https://github.com/govanni0x404/DataShopy',
    images: [
      { src: '/projects/datashopy-app.jpg', alt: 'Ingreso, listado de locales cercanos y ficha de un local con su promoción' },
    ],
    //status: 'En desarrollo',
  },
  {
    id: 'sistema-reservas',
    title: 'Sistema de Reservas (Smart Booking)',
    description:
      'Plataforma de reservas de horas para distintos negocios de servicios (barberías, spas, salones, etc.): el usuario cliente selecciona servicio y trabajador. El sistema calcula en tiempo real los horarios y disponibilidad para evitar choques o reservas duplicadas. Clientes, trabajadores y dueños disponen de vistas personalizadas, para la mejor administración.',
    tags: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL'],
    link: '',
    repo: 'https://github.com/govanni0x404/Sistema-Reserva',
    images: [
      { src: '/projects/reservas-app.jpg', alt: 'Negocios disponibles, elección de horario y panel del dueño en el celular' },
      { src: '/projects/reservas-negocios.jpg', alt: 'Listado de negocios disponibles para reservar' },
      { src: '/projects/reservas-panel.jpg', alt: 'Panel del dueño con las reservas y sus estados' },
    ],
    //status: 'En desarrollo',
  },
  {
    id: 'job-notifier',
    title: 'Job Notifier',
    description:
      'Bot ejecutado automáticamente cada día, busca y analiza ofertas de empleo mediante una API, compara dichas ofertas con el perfil del usuario y notifica por correo únicamente las que coinciden con el perfil del usuario, sin duplicar avisos ya entregados o analizados.',
    tags: ['Node.js', 'GitHub Actions', 'Resend', 'JSearch API'],
    link: '',
    repo: 'https://github.com/govanni0x404/job-notifier',
    images: [
      { src: '/projects/job-notifier-flujo.svg', alt: 'Diagrama animado: GitHub Actions, JSearch API, match con perfil y correo' },
      { src: '/projects/job-notifier-correo.png', alt: 'Correo de ejemplo con ofertas que coinciden con el perfil' },
    ],
  },
]
