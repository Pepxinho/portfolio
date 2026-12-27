import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Carousel from './Carousel.jsx'
import { officialDocs } from '../data/projects.js'

const iconUrl = (name) => `${import.meta.env.BASE_URL}icons/${name}.svg`

// Vista ampliada de un proyecto. Se abre con una animación desde la tarjeta elegida.
export default function ProjectModal({ project, origin, onClose }) {
  const [open, setOpen] = useState(false)
  const panelRef = useRef(null)

  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const raf = requestAnimationFrame(() => setOpen(true))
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

  const close = () => {
    setOpen(false)
    setTimeout(onClose, 320)
  }

  // Punto desde donde "crece" la vista: el centro de la tarjeta que se tocó.
  const originStyle = origin
    ? { '--ox': `${origin.x}px`, '--oy': `${origin.y}px` }
    : {}

  return createPortal(
    <div className={`modal-backdrop ${open ? 'open' : ''}`} onMouseDown={(e) => { if (e.target === e.currentTarget) close() }}>
      <article
        ref={panelRef}
        className="modal-panel"
        style={originStyle}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        tabIndex={-1}
      >
        <button type="button" className="modal-close" onClick={close} aria-label="Cerrar">✕</button>

        <header className="modal-head">
          <p className="eyebrow">{project.role} · {project.year}</p>
          <h2 id="modal-title">{project.title}</h2>
          <p className="muted">{project.summary}</p>
        </header>

        <Carousel images={project.images} title={project.title} />

        <div className="modal-body">
          <section>
            <h3>Qué hace</h3>
            <p>{project.description}</p>
            <div className="modal-links">
              <a className="btn btn-primary" href={project.demo} target="_blank" rel="noreferrer">Ver sitio</a>
              <a className="btn btn-ghost" href={project.code} target="_blank" rel="noreferrer">Ver código</a>
            </div>
          </section>

          <aside className="modal-docs">
            <h3>Documentación</h3>
            <ul>
              {project.docs.map((d) => (
                <li key={d.label}>
                  <a href={d.href} target="_blank" rel="noreferrer">{d.label} <span aria-hidden="true">↗</span></a>
                </li>
              ))}
            </ul>
          </aside>
        </div>

        <section className="modal-stack">
          <h3>Herramientas y qué hace cada una</h3>
          <ul>
            {project.stack.map((s) => (
              <li key={s.name}>
                <span className="skill-icon"><img src={iconUrl(s.icon)} alt="" width="28" height="28" /></span>
                <div>
                  <strong>{s.name}</strong>
                  <p>{s.role}</p>
                  {officialDocs[s.icon] && (
                    <a href={officialDocs[s.icon]} target="_blank" rel="noreferrer" className="doc-link">
                      Documentación oficial ↗
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </div>,
    document.body,
  )
}
