import { profile } from '../data/profile.js'
import Reveal from './Reveal.jsx'

export default function Contact() {
  return (
    <section id="contacto" className="container section">
      <Reveal as="h2" className="section-title">Contacto</Reveal>
      <Reveal as="p" className="section-lead" delay={100}>¿Tenés un proyecto o una propuesta? Escribime y lo charlamos.</Reveal>
      <div className="contact-grid">
        {profile.contact.map((c, i) => (
          <Reveal as="a" key={c.label} className="contact-card" href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" delay={150 + i * 100}>
            <strong>{c.label}</strong>
            <span className="muted">{c.value}</span>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
