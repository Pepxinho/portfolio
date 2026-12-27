import { useState } from 'react'
import { skills, skillCategories } from '../data/skills.js'
import Reveal from './Reveal.jsx'

const iconUrl = (name) => `${import.meta.env.BASE_URL}icons/${name}.svg`

export default function Skills() {
  const [category, setCategory] = useState('todas')
  const [selected, setSelected] = useState(null)

  const current = skills.find((s) => s.name === selected)
  const isDimmed = (s) => category !== 'todas' && s.category !== category

  return (
    <section id="herramientas" className="container section">
      <Reveal as="h2" className="section-title">Herramientas</Reveal>
      <Reveal as="p" className="section-lead" delay={100}>
        Lo que uso para llevar una idea a un sitio que funciona. Pasá el cursor o tocá una para ver para qué la uso.
      </Reveal>

      <Reveal className="skill-tabs" delay={150} role="tablist" aria-label="Filtrar herramientas">
        {skillCategories.map((c) => (
          <button
            key={c.id}
            type="button"
            role="tab"
            aria-selected={category === c.id}
            onClick={() => setCategory(c.id)}
          >
            {c.label}
          </button>
        ))}
      </Reveal>

      <ul className="skill-wall">
        {skills.map((s, i) => (
          <Reveal as="li" key={s.name} delay={200 + i * 50} className={isDimmed(s) ? 'dimmed' : ''}>
            <button
              type="button"
              className={`skill-chip ${selected === s.name ? 'active' : ''}`}
              onMouseEnter={() => setSelected(s.name)}
              onFocus={() => setSelected(s.name)}
              onClick={() => setSelected(s.name)}
              tabIndex={isDimmed(s) ? -1 : 0}
            >
              <span className="skill-icon">
                <img src={iconUrl(s.icon)} alt="" width="30" height="30" loading="lazy" />
              </span>
              <span className="skill-name">{s.name}</span>
            </button>
          </Reveal>
        ))}
      </ul>

      <p className="skill-detail" aria-live="polite">
        {current ? (
          <>
            <strong>{current.name}</strong> {current.detail}
          </>
        ) : (
          <span className="muted">Elegí una herramienta para ver el detalle.</span>
        )}
      </p>
    </section>
  )
}
