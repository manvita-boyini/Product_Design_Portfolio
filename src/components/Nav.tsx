import type { MouseEvent } from 'react'
import { scrollToSection } from '../parallax'
import './Nav.css'
const links = [
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'philosophy', label: 'Design Philosophy' },
  { id: 'play', label: 'Play' },
]
export default function Nav() {
  const go = (id: string) => (e: MouseEvent) => { e.preventDefault(); scrollToSection(id) }
  return (
    <nav aria-label="Primary">
      <span className="logo">Manvita Boyini</span>
      <ul>
        {links.map((l) => (
          <li key={l.id}><a href={`#${l.id}`} onClick={go(l.id)}>{l.label}</a></li>
        ))}
        <li>
          <a href={`${import.meta.env.BASE_URL}Manvita_Boyini_Resume.pdf`} target="_blank" rel="noopener noreferrer">Resume</a>
        </li>
      </ul>
    </nav>
  )
}
