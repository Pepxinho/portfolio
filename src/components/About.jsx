import { profile } from '../data/profile.js'
import Reveal from './Reveal.jsx'

export default function About() {
  const { about } = profile
  return (
    <section id="sobre-mi" className="section">
      <Reveal className="sec-head"><span className="path">01 // sobre-mi</span><h2>{about.title}</h2></Reveal>
      <div className="about-grid">
        <Reveal delay={100}>
          <p className="about-lead">{about.lead}</p>
          <p className="muted">{about.text}</p>
        </Reveal>
        <Reveal className="code-card" delay={200}>
          <pre>
            <span className="k">const</span> ezequiel = {'{'}{'\n'}
            {'  '}rol: <span className="s">"Full Stack Developer Jr."</span>,{'\n'}
            {'  '}base: <span className="s">"Montevideo, UY"</span>,{'\n'}
            {'  '}experiencia: [<span className="s">"Samsung · 6+ años"</span>],{'\n'}
            {'  '}fuerte: [<span className="s">"ventas"</span>, <span className="s">"capacitación"</span>, <span className="s">"soporte"</span>],{'\n'}
            {'  '}idiomas: {'{'} es: <span className="s">"nativo"</span>, en: <span className="s">"C1"</span> {'}'},{'\n'}
            {'  '}buscando: <span className="s">"un equipo de desarrollo"</span>, <span className="c">// 👋</span>{'\n'}
            {'}'};
          </pre>
        </Reveal>
      </div>
    </section>
  )
}
