import { useState } from 'react'
import { projects, upcomingCount } from '../data/projects.js'
import Reveal from './Reveal.jsx'
import ProjectModal from './ProjectModal.jsx'

const filters = [
  { id: 'todos', label: 'Todos' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'fullstack', label: 'Full stack' },
]

export default function Projects() {
  const [active, setActive] = useState('todos')
  const [selected, setSelected] = useState(null)
  const [origin, setOrigin] = useState(null)
  const visible = active === 'todos' ? projects : projects.filter((p) => p.category === active)

  const openProject = (project, e) => {
    const r = e.currentTarget.getBoundingClientRect()
    setOrigin({ x: r.left + r.width / 2, y: r.top + r.height / 2 })
    setSelected(project)
  }

  return (
    <section id="proyectos" className="container section">
      <Reveal as="h2" className="section-title">Proyectos</Reveal>
      <Reveal as="p" className="section-lead" delay={100}>
        Tocá un proyecto para verlo completo: capturas, herramientas y documentación.
      </Reveal>
      <Reveal className="filters" delay={150}>
        {filters.map((f) => (
          <button key={f.id} type="button" aria-pressed={active === f.id} onClick={() => setActive(f.id)}>
            {f.label}
          </button>
        ))}
      </Reveal>
      <div className="project-grid">
        {visible.map((p, i) => (
          <Reveal as="article" key={p.slug} className="card" delay={200 + i * 100}>
            <button type="button" className="card-open" onClick={(e) => openProject(p, e)} aria-label={`Ver detalle de ${p.title}`}>
              <div className="thumb">
                {p.images[0] ? <img src={p.images[0].src} alt="" /> : <span>{p.stack[0]?.name}</span>}
                <span className="thumb-hint">Ver proyecto</span>
              </div>
              <div className="card-body">
                {p.example && <span className="badge">Ejemplo</span>}
                <h3>{p.title}</h3>
                <p>{p.summary}</p>
                <ul className="tags">
                  {p.stack.map((s) => <li key={s.name}>{s.name}</li>)}
                </ul>
              </div>
            </button>
          </Reveal>
        ))}
        {Array.from({ length: upcomingCount }, (_, i) => (
          <Reveal as="article" key={`soon-${i}`} className="card card-soon" delay={200 + (visible.length + i) * 100} aria-label="Próximamente">
            <div className="thumb soon-thumb">
              <span className="soon-label">Próximamente</span>
            </div>
            <div className="card-body">
              <span className="badge">En desarrollo</span>
              <h3>Nuevo proyecto en camino</h3>
              <p>Estoy trabajando en lo próximo que va a sumarse a este portfolio.</p>
            </div>
          </Reveal>
        ))}
      </div>
      {selected && (
        <ProjectModal project={selected} origin={origin} onClose={() => setSelected(null)} />
      )}
    </section>
  )
}
