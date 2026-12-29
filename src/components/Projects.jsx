import { useState } from 'react'
import { projects, upcomingCount } from '../data/projects.js'
import Reveal from './Reveal.jsx'
import ProjectModal from './ProjectModal.jsx'

// Texto de las tarjetas de "Próximamente".
const upcomingCmds = ['$ git checkout -b proximamente', '$ npm run build:futuro', '$ git commit -m "wip"']

export default function Projects() {
  const [selected, setSelected] = useState(null)
  const [origin, setOrigin] = useState(null)

  const openProject = (project, e) => {
    const r = e.currentTarget.getBoundingClientRect()
    setOrigin({ x: r.left + r.width / 2, y: r.top + r.height / 2 })
    setSelected(project)
  }

  return (
    <section id="proyectos" className="section">
      <Reveal className="sec-head"><span className="path">03 // proyectos</span><h2>Proyectos</h2></Reveal>
      <div className="proj-grid">
        {projects.map((p, i) => (
          <Reveal as="article" key={p.slug} className="proj" delay={100 + i * 100}>
            <button type="button" className="proj-open" onClick={(e) => openProject(p, e)} aria-label={`Ver detalle de ${p.title}`}>
              <span className="proj-bar">
                <i /><i /><i /><span className="path">~/proyectos/{p.slug}</span><span className="proj-hint">abrir ↗</span>
              </span>
              <span className="proj-shot">{p.images[0] && <img src={p.images[0].src} alt="" />}</span>
              <span className="proj-body">
                <h3>{p.title}</h3>
                <p>{p.summary}</p>
                <span className="tags">{p.stack.map((s) => <span key={s.name}>{s.name}</span>)}</span>
              </span>
            </button>
          </Reveal>
        ))}
        {Array.from({ length: upcomingCount }, (_, i) => (
          <Reveal as="article" key={`soon-${i}`} className="proj soon" delay={100 + (projects.length + i) * 100}>
            <span className="proj-bar"><i /><i /><i /><span className="path">~/proyectos/proximo-{i + 1}</span></span>
            <span className="proj-shot"><span>{upcomingCmds[i % upcomingCmds.length]}<span className="blink">_</span></span></span>
            <span className="proj-body">
              <h3>Próximamente</h3>
              <p>Un nuevo proyecto está en desarrollo.</p>
            </span>
          </Reveal>
        ))}
      </div>
      {selected && <ProjectModal project={selected} origin={origin} onClose={() => setSelected(null)} />}
    </section>
  )
}
