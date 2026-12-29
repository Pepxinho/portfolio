import { profile } from '../data/profile.js'

// Líneas de código que suben flotando detrás de la portada: [texto, posición, duración, inicio, tamaño].
const rain = [
  ['npm run dev', '4%', 14, 0, .85],
  ['const dev = "Ezequiel"', '14%', 19, -6, .75],
  ['<Portfolio />', '26%', 16, -11, .8],
  ['git commit -m "feat: hero"', '38%', 22, -3, .7],
  ['useState()', '50%', 17, -14, .85],
  ['SELECT * FROM proyectos;', '61%', 21, -8, .72],
  ['git push origin main', '72%', 15, -2, .8],
  ['dotnet build', '83%', 20, -12, .75],
  ['{ }', '92%', 18, -5, .85],
  ['export default App', '9%', 24, -17, .7],
  ['console.log("hola")', '33%', 26, -20, .7],
  ['public class Venta { }', '56%', 23, -9, .72],
  ['import React from "react"', '78%', 25, -19, .7],
  ['0101', '46%', 13, -7, .9],
  ['=>', '66%', 12, -1, .9],
]

export default function Hero() {
  const sales = profile.tagline.split(' · ')[0]
  return (
    <header id="inicio" className="hero">
      <div className="code-rain" aria-hidden="true">
        {rain.map(([text, x, d, t, s]) => (
          <span key={text} style={{ '--x': x, '--d': `${d}s`, '--t': `${t}s`, '--s': `${s}rem` }}>{text}</span>
        ))}
      </div>

      <div className="hero-inner">
        <div className="hero-main">
          <div className="terminal">
            <div className="term-bar"><i /><i /><i /><span className="title">ezequiel@portfolio: ~</span></div>
            <div className="term-body">
              <p className="cmd type" style={{ margin: 0, '--delay': '200ms' }}><span className="accent">$</span> whoami</p>
              <h1 className="glitch" data-text={profile.name}>{profile.name}</h1>
              <p className="cmd type" style={{ '--delay': '1600ms' }}><span className="accent">$</span> cat rol.txt</p>
              <p className="out fade" style={{ '--delay': '2300ms' }}>{profile.cv.role} · {sales}</p>
              <p className="cmd type" style={{ '--delay': '2800ms' }}><span className="accent">$</span> echo $MISION</p>
              <p className="out mission fade" style={{ '--delay': '3600ms' }}>{profile.intro}</p>
              <p className="fade" style={{ marginTop: 16, '--delay': '4100ms' }}><span className="accent">$</span> <span className="cursor-block blink" /></p>
            </div>
          </div>
          <div className="hero-actions fade" style={{ '--delay': '4100ms' }}>
            <a href="#proyectos" className="btn btn-primary">ver_proyectos()</a>
            <a href="#contacto" className="btn btn-ghost">contactar()</a>
          </div>
        </div>

        <div className="photo-wrap">
          <div className="photo-frame">
            <img src={profile.photo} alt={`Foto de ${profile.name}`} />
            <span className="scan" aria-hidden="true" />
          </div>
          <span className="badge-float b1">&lt;React /&gt;</span>
          <span className="badge-float b2">C# · .NET</span>
          <span className="badge-float b3"><span className="accent">●</span> disponible</span>
        </div>
      </div>
    </header>
  )
}
