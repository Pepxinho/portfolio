import { profile } from '../data/profile.js'

export default function Footer() {
  return (
    <footer className="site-footer">
      © {new Date().getFullYear()} {profile.name} · hecho con React y Vite · <span className="accent">exit 0</span>
    </footer>
  )
}
