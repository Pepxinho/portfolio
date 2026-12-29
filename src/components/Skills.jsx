import { useEffect, useRef, useState } from 'react'
import { skills } from '../data/skills.js'
import Reveal from './Reveal.jsx'

const iconUrl = (name) => `${import.meta.env.BASE_URL}icons/${name}.svg`

// Carpetas de la "terminal" y qué categorías de skills.js entran en cada una.
const dirs = [
  { label: 'frontend/', cats: ['frontend'] },
  { label: 'backend/', cats: ['backend'] },
  { label: 'datos/ · versiones/', cats: ['datos', 'versiones'] },
]

// Herramientas como salida de "ls": al pasar el mouse o tocar una, aparece un globo
// con su descripción y la terminal escribe sola un "man" con lo que hace.
export default function Skills() {
  const [current, setCurrent] = useState(null)
  const [typed, setTyped] = useState('')
  const timer = useRef(null)

  useEffect(() => {
    clearInterval(timer.current)
    if (!current) return
    let i = 0
    setTyped('')
    timer.current = setInterval(() => {
      i += 2
      setTyped(current.detail.slice(0, i))
      if (i >= current.detail.length) clearInterval(timer.current)
    }, 18)
    return () => clearInterval(timer.current)
  }, [current])

  return (
    <section id="stack" className="section">
      <Reveal className="sec-head"><span className="path">02 // stack</span><h2>Herramientas</h2></Reveal>
      <Reveal className="code-card tools-card" delay={100}>
        <div className="card-cmd">
          <span className="accent">$</span> ls ./stack --con-logos <span style={{ opacity: .7 }}>· pasá el mouse o tocá una herramienta</span>
        </div>
        <ul className="term-list">
          {dirs.map((dir) => [
            <li key={dir.label} className="dir">{dir.label}</li>,
            ...skills
              .filter((s) => dir.cats.includes(s.category))
              .map((s) => (
                <li key={s.name}>
                  <button
                    type="button"
                    className={`tool ${current?.name === s.name ? 'on' : ''}`}
                    data-tip={s.detail}
                    onMouseEnter={() => setCurrent(s)}
                    onFocus={() => setCurrent(s)}
                    onClick={() => setCurrent(s)}
                  >
                    <img src={iconUrl(s.icon)} alt="" width="26" height="26" loading="lazy" />
                    {s.name}
                  </button>
                </li>
              )),
          ])}
        </ul>
        <p className="man" aria-live="polite">
          <span className="accent">$</span> man{' '}
          {current ? (
            <><b>{current.icon}</b> <span className="out">→ {typed}</span></>
          ) : (
            <span className="out">elegí una herramienta</span>
          )}{' '}
          <span className="cur" />
        </p>
      </Reveal>
    </section>
  )
}
