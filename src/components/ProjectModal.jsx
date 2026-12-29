import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Carousel from './Carousel.jsx'
import { officialDocs } from '../data/projects.js'

const iconUrl = (name) => `${import.meta.env.BASE_URL}icons/${name}.svg`

// Vista ampliada de un proyecto, como una ventana de terminal que crece desde la tarjeta elegida.
export default function ProjectModal({ project, origin, onClose }) {
  const [open, setOpen] = useState(false)
  const panelRef = useRef(null)

  const close = () => {
    setOpen(false)
    setTimeout(onClose, 320)
  }

  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const raf = requestAnimationFrame(() => requestAnimationFrame(() => setOpen(true)))
    panelRef.current?.focus()
    const onKey = (e) => { if (e.key === 'Escape') close() }
    window.addEventListener('keydown', onKey)
    return () => {
      cancelAnimationFrame(raf)
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const originStyle = origin ? { '--ox': `${origin.x}px`, '--oy': `${origin.y}px` } : {}

  return createPortal(
    <div className={`modal ${open ? 'open' : ''}`} onMouseDown={(e) => { if (e.target === e.currentTarget) close() }}>
      <article ref={panelRef} className="panel" style={originStyle} role="dialog" aria-modal="true" aria-labelledby="modal-title" tabIndex={-1}>
        <div className="term-bar">
          <i /><i /><i /><span className="title">~/proyectos/{project.slug}/README.md</span>
          <button type="button" className="panel-close" onClick={close} aria-label="Cerrar">esc ✕</button>
        </div>
        <div className="panel-in">
          <h3>// {project.role.toLowerCase()} · {project.year}</h3>
          <h2 id="modal-title">{project.title}</h2>
          <p className="sub">{project.summary}</p>

          <Carousel images={project.images} title={project.title} />

          <div className="pgrid">
            <div>
              <h3>// qué hace</h3>
              <p>{project.description}</p>
              <div className="plinks">
                <a className="btn btn-primary" href={project.demo} target="_blank" rel="noreferrer">ver_sitio()</a>
                <a className="btn btn-ghost" href={project.code} target="_blank" rel="noreferrer">ver_codigo()</a>
              </div>
            </div>
            <aside className="docs">
              <h3>// documentación</h3>
              <ul>
                {project.docs.map((d) => (
                  <li key={d.label}><a href={d.href} target="_blank" rel="noreferrer">{d.label} ↗</a></li>
                ))}
              </ul>
            </aside>
          </div>

          <section className="pstack">
            <h3>// herramientas y qué hace cada una</h3>
            <ul>
              {project.stack.map((s) => (
                <li key={s.name}>
                  <img src={iconUrl(s.icon)} alt="" width="30" height="30" />
                  <div>
                    <strong>{s.name}</strong>
                    <p>{s.role}</p>
                    {officialDocs[s.icon] && (
                      <a className="doc-link" href={officialDocs[s.icon]} target="_blank" rel="noreferrer">documentación oficial ↗</a>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </article>
    </div>,
    document.body,
  )
}
