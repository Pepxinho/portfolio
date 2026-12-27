import { profile } from '../data/profile.js'

export default function Footer() {
  return (
    <footer className="site-footer">
      © {new Date().getFullYear()} {profile.name} · Hecho con React y Vite
    </footer>
  )
}
