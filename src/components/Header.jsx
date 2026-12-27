import { useEffect, useState } from 'react'
import { profile } from '../data/profile.js'

export default function Header() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  return (
    <header className="site-header">
      <nav className="container nav">
        <a href="#inicio" className="brand">{profile.name}</a>
        <div className="nav-links">
          <a href="#sobre-mi">Sobre mí</a>
          <a href="#herramientas">Herramientas</a>
          <a href="#proyectos">Proyectos</a>
          <a href="#cv">CV</a>
          <a href="#contacto">Contacto</a>
          <button
            type="button"
            className="theme-toggle"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label="Cambiar entre modo claro y oscuro"
          >
            {theme === 'dark' ? '☀ Claro' : '☾ Oscuro'}
          </button>
        </div>
      </nav>
    </header>
  )
}
