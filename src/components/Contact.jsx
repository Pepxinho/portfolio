import { profile } from '../data/profile.js'
import Reveal from './Reveal.jsx'

export default function Contact() {
  const width = Math.max(...profile.contact.map((c) => c.label.length))
  return (
    <section id="contacto" className="section">
      <Reveal className="sec-head"><span className="path">05 // contacto</span><h2>Hablemos</h2></Reveal>
      <Reveal className="code-card" delay={100}>
        <div className="contact-term">
          <span className="lbl"><span className="accent">$</span> contactar --ezequiel</span>
          {profile.contact.map((c) => (
            <a key={c.label} href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
              <span className="lbl">{c.label.toLowerCase().padEnd(width)} →</span> {c.value}
            </a>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
