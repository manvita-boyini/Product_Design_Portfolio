import { links } from '../data/links'
import './ClosingBand.css'

const social: { label: string; href: string }[] = [
  { label: 'Behance', href: links.behance },
  { label: 'Medium', href: links.medium },
  { label: 'LinkedIn', href: links.linkedin },
]

export default function ClosingBand() {
  return (
    <div className="closing">
      <h2>Good design starts with curiosity. Let’s see what we can create together.</h2>
      <div className="links">
        {social.map((s) =>
          s.href ? (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>
          ) : (
            <span key={s.label} data-placeholder="link">{s.label}</span>
          ),
        )}
      </div>
    </div>
  )
}
