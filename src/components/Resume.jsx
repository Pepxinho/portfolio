import { profile } from '../data/profile.js'
import Reveal from './Reveal.jsx'

// Hashes decorativos para que la carrera se lea como un "git log".
const hashes = ['a1f9c3e', '7be21d0', '3c04f8a', '0e5d6b2', '9d1a7f4', 'c62e0b5']

export default function Resume() {
  const { cv } = profile
  const [degree, ...courses] = cv.education
  const entries = [
    ...cv.experience.map((job) => ({
      msg: `${job.title} · ${job.place}`,
      meta: `${job.period.toLowerCase()} · ${job.detail}`,
    })),
    {
      msg: `${degree.title} · ${degree.place}`,
      meta: [degree.period, ...courses.filter((c) => !c.period).map((c) => `${c.title} (${c.place})`)].filter(Boolean).join(' · '),
    },
  ]

  return (
    <section id="cv" className="section">
      <Reveal className="sec-head"><span className="path">04 // cv</span><h2>Currículum</h2></Reveal>
      <Reveal className="code-card" delay={100}>
        <div className="card-cmd"><span className="accent">$</span> git log --carrera</div>
        <ol className="git-log">
          {entries.map((e, i) => (
            <li key={e.msg}>
              <span className="hash">{hashes[i % hashes.length]}</span>
              <span className="msg">{e.msg}</span>
              <span className="meta">{e.meta}</span>
            </li>
          ))}
        </ol>
      </Reveal>
      <Reveal className="cv-actions" delay={200}>
        <a className="btn btn-primary" href={cv.file} download="CV-Ezequiel-Martin.pdf">descargar_cv.pdf</a>
        <a className="btn btn-ghost" href={cv.file} target="_blank" rel="noreferrer">ver_en_navegador()</a>
      </Reveal>
    </section>
  )
}
