// Tus proyectos. Para sumar uno, copiá un bloque { ... } y cambiá sus datos.
//
// category: 'frontend', 'backend' o 'fullstack' (para los filtros).
// images:   capturas del carrete. Guardalas en public/proyectos/ y poné './proyectos/nombre.png'.
// stack:    cada herramienta con lo que hace en ESTE proyecto (icon = nombre del logo en public/icons).
// docs:     accesos rápidos a la documentación del proyecto (README, guía, API, etc.).
// Los proyectos marcados con example: true son de muestra y tienen capturas de ejemplo.

// Documentación oficial de cada herramienta, para el enlace de cada una.
export const officialDocs = {
  html5: 'https://developer.mozilla.org/es/docs/Web/HTML',
  css3: 'https://developer.mozilla.org/es/docs/Web/CSS',
  javascript: 'https://developer.mozilla.org/es/docs/Web/JavaScript',
  react: 'https://react.dev/learn',
  nodejs: 'https://nodejs.org/docs/latest/api/',
  python: 'https://docs.python.org/es/3/',
  csharp: 'https://learn.microsoft.com/es-es/dotnet/csharp/',
  visualbasic: 'https://learn.microsoft.com/es-es/dotnet/visual-basic/',
  mysql: 'https://dev.mysql.com/doc/',
  microsoftsqlserver: 'https://learn.microsoft.com/es-es/sql/sql-server/',
  git: 'https://git-scm.com/doc',
  github: 'https://docs.github.com/es',
}

export const projects = [
  {
    slug: 'hollyland',
    title: 'Hollyland en Uruguay',
    summary: 'Landing de marca para Hollyland, sin precios, que lleva a comercios de Uruguay con Ofimax como vendedor principal.',
    description:
      'Una landing conceptual para la marca Hollyland: micrófonos LARK, video Pyro, intercomunicadores Solidcom y cámaras. Tiene una portada con un titular que va rotando entre tipos de usuario, un explorador de productos con ficha detallada, un recomendador que sugiere equipos según el uso y una sección de dónde comprar en Uruguay, con Ofimax destacado. No muestra precios: cada botón de compra lleva al comercio. Es un proyecto de portfolio y no un sitio oficial de la marca.',
    category: 'frontend',
    year: '2026',
    role: 'Diseño y desarrollo',
    images: [
      { src: './proyectos/hollyland-1.jpg', caption: 'Portada con la foto oficial y el titular que rota entre creadores, periodistas, docentes y productoras.' },
      { src: './proyectos/hollyland-2.jpg', caption: 'Productos por línea, con cifras clave y botones para comprar o ver la ficha.' },
      { src: './proyectos/hollyland-3.jpg', caption: 'Ficha del producto en una ventana emergente, con especificaciones y dónde comprarlo.' },
      { src: './proyectos/hollyland-4.jpg', caption: 'Recomendador: elegís para qué lo vas a usar y te sugiere dos equipos.' },
      { src: './proyectos/hollyland-5.jpg', caption: 'Dónde comprar, con Ofimax como vendedor principal y acceso directo a cada producto.' },
    ],
    stack: [
      { name: 'React', icon: 'react', role: 'Componentes de cada sección, la ficha emergente y el recomendador, con los productos y comercios cargados desde un solo archivo de datos.' },
      { name: 'JavaScript', icon: 'javascript', role: 'El titular que rota, los filtros por uso, las animaciones al bajar y el cierre de la ficha con teclado.' },
      { name: 'CSS3', icon: 'css3', role: 'Diseño adaptable a celular, modo claro y oscuro según el sistema y animaciones que respetan la opción de reducir movimiento.' },
      { name: 'GitHub', icon: 'github', role: 'Repositorio del código y publicación automática en GitHub Pages en cada cambio.' },
    ],
    docs: [
      { label: 'README del proyecto', href: 'https://github.com/Pepxinho/hollyland-landing#readme' },
      { label: 'Repositorio en GitHub', href: 'https://github.com/Pepxinho/hollyland-landing' },
    ],
    demo: 'https://pepxinho.github.io/hollyland-landing/',
    code: 'https://github.com/Pepxinho/hollyland-landing',
  },
  {
    slug: 'crm',
    title: '[CRM simple para seguimiento de clientes]',
    summary: 'Registro de clientes y oportunidades de venta, con estados y próximos pasos.',
    description:
      'Una herramienta para seguir cada oportunidad de venta desde el primer contacto hasta el cierre. Muestra un tablero por etapas, una ficha por cliente con su historial y un reporte de ventas por mes. Nace de mi experiencia en ventas B2B y B2C.',
    category: 'fullstack',
    year: '2026',
    role: 'Desarrollo full stack',
    images: [
      { src: './proyectos/crm-1.svg', caption: 'Tablero de oportunidades por etapa de venta.' },
      { src: './proyectos/crm-2.svg', caption: 'Ficha de cliente con historial y actividad.' },
      { src: './proyectos/crm-3.svg', caption: 'Reporte de ventas mensual.' },
    ],
    stack: [
      { name: 'React', icon: 'react', role: 'Interfaz del tablero y de las fichas, con componentes reutilizables y estado de cada oportunidad.' },
      { name: 'Node.js', icon: 'nodejs', role: 'API que guarda y consulta clientes, oportunidades y notas.' },
      { name: 'MySQL', icon: 'mysql', role: 'Base de datos con las tablas de clientes, etapas y actividades.' },
      { name: 'GitHub', icon: 'github', role: 'Repositorio del código y publicación de versiones.' },
    ],
    docs: [
      { label: 'README del proyecto', href: '#' },
      { label: 'Documentación de la API', href: '#' },
      { label: 'Modelo de la base de datos', href: '#' },
    ],
    demo: '#',
    code: '#',
    example: true,
  },
  {
    slug: 'api',
    title: '[API de cotizaciones]',
    summary: 'Servicio que arma cotizaciones a partir de una lista de precios en SQL Server.',
    description:
      'Un servicio que recibe los productos y cantidades de un pedido y devuelve una cotización con descuentos por volumen. Lee la lista de precios desde SQL Server y documenta cada endpoint para que otros sistemas lo usen fácil.',
    category: 'backend',
    year: '2026',
    role: 'Desarrollo backend',
    images: [
      { src: './proyectos/api-1.svg', caption: 'Documentación de los endpoints.' },
      { src: './proyectos/api-2.svg', caption: 'Respuesta de una cotización en formato JSON.' },
      { src: './proyectos/api-3.svg', caption: 'Tabla de precios en SQL Server.' },
    ],
    stack: [
      { name: 'C#', icon: 'csharp', role: 'Lógica de la API: cálculo de precios, descuentos y validación de pedidos.' },
      { name: 'SQL Server', icon: 'microsoftsqlserver', role: 'Lista de precios y procedimientos que arman cada cotización.' },
      { name: 'Git', icon: 'git', role: 'Control de versiones y trabajo por ramas para cada mejora.' },
    ],
    docs: [
      { label: 'README del proyecto', href: '#' },
      { label: 'Referencia de endpoints', href: '#' },
    ],
    demo: '#',
    code: '#',
    example: true,
  },
]
