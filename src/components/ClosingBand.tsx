import { links } from '../data/links'
import Button from './Button'
import './ClosingBand.css'

const social: { label: string; href: string }[] = [
  { label: 'Behance', href: links.behance },
  { label: 'Medium', href: links.medium },
  { label: 'LinkedIn', href: links.linkedin },
]

export default function ClosingBand() {
  return (
    <div className="closing">
      <h2>Like what you’re seeing? There’s more where that came from.</h2>
      <Button href={links.designLab}>See more in Design Lab</Button>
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
