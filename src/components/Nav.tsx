import type { MouseEvent } from 'react'
import { scrollToSection } from '../parallax'
import './Nav.css'
const resumeHref = `${import.meta.env.BASE_URL}Manvita_Boyini_Resume.pdf`
const links = [
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'resume', label: 'Resume', href: resumeHref },
  { id: 'play', label: 'Play' },
  { id: 'philosophy', label: 'Design Philosophy' },
]
export default function Nav() {
  const go = (id: string) => (e: MouseEvent) => { e.preventDefault(); scrollToSection(id) }
  return (
    <nav aria-label="Primary">
      <span className="logo">Manvita Boyini</span>
      <ul>
        {links.map((l) => (
          <li key={l.id}>
            {l.href
              ? <a href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>
              : <a href={`#${l.id}`} onClick={go(l.id)}>{l.label}</a>}
          </li>
        ))}
      </ul>
    </nav>
  )
}
