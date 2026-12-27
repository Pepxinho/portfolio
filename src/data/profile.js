// Tus datos personales. Cambiá lo que necesites y el sitio se actualiza solo.
export const profile = {
  firstName: 'Ezequiel',
  lastName: 'Martin',
  name: 'Ezequiel Martin',
  tagline: 'Ventas B2B y B2C · Desarrollo web',
  intro:
    'Uno la experiencia comercial con el desarrollo web. Sé lo que un cliente necesita ver para decidir, y lo llevo al código con sitios claros, rápidos y pensados para generar negocio.',
  // Tu foto está en public/foto.jpg. Para cambiarla, reemplazá ese archivo.
  photo: './foto.jpg',
  about: {
    lead: 'Desarrollador Jr. orientado a JavaScript y al desarrollo full stack, con base en Montevideo, Uruguay.',
    title: 'De la venta al código',
    text:
      'Me formé en Ingeniería en Computación y trabajo con C#, .NET, SQL Server y React. Antes de dedicarme al desarrollo pasé más de 6 años en Samsung, entre ventas, capacitación y soporte técnico a equipos comerciales. Hoy busco sumarme a un equipo de desarrollo donde aplicar lo técnico sin perder de vista al cliente.',
    highlights: [
      'Más de 6 años en Samsung, del asesoramiento comercial a la capacitación',
      'Capacitación de equipos comerciales e influencers',
      'Soporte técnico y documentación para equipos y tiendas oficiales',
      'Trabajo coordinado con marketing y e-marketing',
    ],
  },
  contact: [
    { label: 'Correo', value: 'emartin21@hotmail.com', href: 'mailto:emartin21@hotmail.com' },
    { label: 'LinkedIn', value: 'linkedin.com/in/ezequielmartin-', href: 'https://www.linkedin.com/in/ezequielmartin-' },
    { label: 'GitHub', value: 'github.com/Pepxinho', href: 'https://github.com/Pepxinho' },
  ],
  // Currículum: el PDF está en public/cv. Para actualizarlo, reemplazá ese archivo con el mismo nombre.
  cv: {
    file: './cv/CV-Ezequiel-Martin.pdf',
    role: 'Junior .NET / Full Stack Developer',
    summary:
      'Formación en Ingeniería en Computación, cursos de React y de C# con SQL Server, y más de 6 años de experiencia en Samsung en ventas, capacitación y soporte técnico.',
    experience: [
      { title: 'Asesor comercial y ventas', place: 'Samsung', period: 'Nov 2024 – Abr 2026', detail: 'Asesoramiento técnico y comercial, recomendación de soluciones según cada cliente y gestión de facturación electrónica.' },
      { title: 'Trainer Senior', place: 'Samsung', period: 'Mar 2020 – Jul 2024', detail: 'Capacitaciones sobre productos, material técnico, soporte a equipos comerciales y coordinación con marketing.' },
      { title: 'Personal Assistant', place: 'Samsung', period: 'Nov 2019 – Feb 2020', detail: 'Asesoramiento técnico a clientes premium y apoyo a la fuerza de venta.' },
    ],
    education: [
      { title: 'Ingeniería en Computación', place: 'FING, Udelar', period: '2019' },
      { title: 'Desarrollo Web Front End con React', place: 'Coderhouse', period: '' },
      { title: 'Programación C# y SQL Server', place: 'Fundación Forge', period: '' },
      { title: 'Bachillerato EMT Tecnológico', place: 'ESI Buceo', period: '2015 – 2018' },
    ],
    languages: ['Español: nativo', 'Inglés: C1 avanzado'],
  },
}
