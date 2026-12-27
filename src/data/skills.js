// Herramientas. category define en qué pestaña aparece; detail es el texto que se muestra al pasar el cursor.
// Los logos están en public/icons.
export const skillCategories = [
  { id: 'todas', label: 'Todas' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend y lenguajes' },
  { id: 'datos', label: 'Bases de datos' },
  { id: 'versiones', label: 'Control de versiones' },
]

export const skills = [
  { name: 'HTML5', icon: 'html5', category: 'frontend', detail: 'Estructura semántica y accesible para cada página.' },
  { name: 'CSS3', icon: 'css3', category: 'frontend', detail: 'Diseño responsive, animaciones y maquetación con Grid y Flexbox.' },
  { name: 'JavaScript', icon: 'javascript', category: 'frontend', detail: 'Interacción, lógica en el navegador y consumo de APIs.' },
  { name: 'React', icon: 'react', category: 'frontend', detail: 'Interfaces por componentes, con hooks y manejo de estado.' },
  { name: 'Node.js', icon: 'nodejs', category: 'backend', detail: 'APIs y servidores con JavaScript.' },
  { name: 'Python', icon: 'python', category: 'backend', detail: 'Automatización, scripts y trabajo con datos.' },
  { name: 'C#', icon: 'csharp', category: 'backend', detail: 'Aplicaciones y servicios sobre .NET.' },
  { name: 'Visual Basic', icon: 'visualbasic', category: 'backend', detail: 'Automatización y aplicaciones de escritorio.' },
  { name: 'MySQL', icon: 'mysql', category: 'datos', detail: 'Diseño de bases relacionales y consultas.' },
  { name: 'SQL Server', icon: 'microsoftsqlserver', category: 'datos', detail: 'Consultas, procedimientos y reportes en entornos empresariales.' },
  { name: 'Git', icon: 'git', category: 'versiones', detail: 'Control de versiones y trabajo por ramas.' },
  { name: 'GitHub', icon: 'github', category: 'versiones', detail: 'Repositorios, colaboración y publicación de proyectos.' },
]
