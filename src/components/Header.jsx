import { useEffect, useRef, useState } from 'react'

const links = [
  { href: '#sobre-mi', label: './sobre-mi' },
  { href: '#stack', label: './stack' },
  { href: '#proyectos', label: './proyectos' },
  { href: '#cv', label: './cv' },
  { href: '#contacto', label: './contacto' },
]

// Navbar: transparente arriba, de vidrio y más compacta al bajar,
// con una barra que marca cuánto bajaste y la sección activa subrayada.
export default function Header() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark')
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState(-1)
  const barRef = useRef(null)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      const max = document.documentElement.scrollHeight - window.innerHeight
      setScrolled(y > 40)
      if (barRef.current) barRef.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`
      let current = -1
      links.forEach((l, i) => {
        const el = document.querySelector(l.href)
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) current = i
      })
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <a href="#inicio" className="brand">
        <span className="accent">~/</span>ezequiel<span className="accent blink">_</span>
      </a>
      <div className="nav-links">
        {links.map((l, i) => (
          <a key={l.href} href={l.href} className={`nav-link ${active === i ? 'active' : ''}`}>{l.label}</a>
        ))}
        <button
          type="button"
          className="theme-toggle"
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          aria-label="Cambiar entre modo claro y oscuro"
        >
          {theme === 'dark' ? '☀ claro' : '☾ oscuro'}
        </button>
      </div>
      <span ref={barRef} className="progress" aria-hidden="true" />
    </nav>
  )
}
