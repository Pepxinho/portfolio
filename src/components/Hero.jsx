import { profile } from '../data/profile.js'

// Parte una palabra en letras para animarlas una por una al cargar el sitio.
function AnimatedWord({ text, startIndex = 0, className = '' }) {
  return (
    <span className={`word ${className}`} aria-hidden="true">
      <span className="shine">
        {[...text].map((ch, i) => (
          <span key={i} className="char" style={{ '--i': startIndex + i }}>{ch}</span>
        ))}
      </span>
    </span>
  )
}

export default function Hero() {
  const { firstName, lastName } = profile
  return (
    <section id="inicio" className="hero">
      <div className="hero-photo" aria-hidden={!profile.photo}>
        {profile.photo && <img src={profile.photo} alt={`Foto de ${profile.name}`} />}
      </div>
      <div className="container hero-inner">
        <div className="hero-text">
          <p className="eyebrow intro-anim" style={{ '--delay': '100ms' }}>{profile.tagline}</p>
          <h1 className="hero-name" aria-label={profile.name}>
            <AnimatedWord text={firstName} />
            <AnimatedWord text={lastName} startIndex={firstName.length} className="outline" />
          </h1>
          <span className="hero-rule" aria-hidden="true" />
          <p className="hero-intro intro-anim" style={{ '--delay': '1100ms' }}>{profile.intro}</p>
          <div className="hero-actions intro-anim" style={{ '--delay': '1250ms' }}>
            <a href="#proyectos" className="btn btn-primary">Ver proyectos</a>
            <a href="#contacto" className="btn btn-ghost">Contactarme</a>
          </div>
        </div>
      </div>
    </section>
  )
}
