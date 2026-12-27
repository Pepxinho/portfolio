import { profile } from '../data/profile.js'
import Reveal from './Reveal.jsx'

export default function Resume() {
  const { cv } = profile
  return (
    <section id="cv" className="container section">
      <Reveal as="h2" className="section-title">Currículum</Reveal>
      <Reveal as="p" className="section-lead" delay={100}>
        <strong className="cv-role">{cv.role}</strong> {cv.summary}
      </Reveal>

      <div className="cv-grid">
        <Reveal className="cv-col" delay={150}>
          <h3>Experiencia</h3>
          <ol className="timeline">
            {cv.experience.map((job) => (
              <li key={job.title + job.period}>
                <span className="tl-period">{job.period}</span>
                <strong>{job.title}</strong> <span className="muted">· {job.place}</span>
                <p className="muted">{job.detail}</p>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal className="cv-col" delay={250}>
          <h3>Formación</h3>
          <ul className="cv-list">
            {cv.education.map((ed) => (
              <li key={ed.title}>
                <strong>{ed.title}</strong>
                <span className="muted">{ed.place}{ed.period ? ` · ${ed.period}` : ''}</span>
              </li>
            ))}
          </ul>
          <h3>Idiomas</h3>
          <ul className="cv-list">
            {cv.languages.map((l) => <li key={l}>{l}</li>)}
          </ul>
        </Reveal>
      </div>

      <Reveal className="cv-actions" delay={300}>
        <a className="btn btn-primary" href={cv.file} download="CV-Ezequiel-Martin.pdf">Descargar CV en PDF</a>
        <a className="btn btn-ghost" href={cv.file} target="_blank" rel="noreferrer">Verlo en el navegador</a>
      </Reveal>
    </section>
  )
}
