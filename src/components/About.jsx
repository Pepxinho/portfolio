import { profile } from '../data/profile.js'
import Reveal from './Reveal.jsx'

export default function About() {
  const { about } = profile
  return (
    <section id="sobre-mi" className="container section">
      <Reveal as="h2" className="section-title">Sobre mí</Reveal>
      <Reveal as="p" className="section-lead" delay={100}>{about.lead}</Reveal>
      <div className="about-grid">
        <Reveal className="about-main" delay={150}>
          <h3>{about.title}</h3>
          <p className="muted">{about.text}</p>
        </Reveal>
        <Reveal className="about-side" delay={250}>
          <h3>En qué me destaco</h3>
          <ul className="check-list">
            {about.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
