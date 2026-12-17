import type { ReactNode } from 'react'
import { scrollToSection } from '../parallax'
import { base, navigate } from '../route'

interface Props {
  href?: string
  children: ReactNode
}

/**
 * Pill button. Without an href (placeholder) it renders an inert span
 * with the same look, so nothing links to a made-up URL.
 */
export default function Button({ href, children }: Props) {
  if (!href) return <span className="btn" data-placeholder="link">{children}</span>
  const external = /^https?:\/\//.test(href)
  const onClick = href.startsWith('#') && !href.startsWith('#/')
    ? (e: React.MouseEvent) => { e.preventDefault(); scrollToSection(href.slice(1)) }
    : href.startsWith(`${base}projects/`)
      ? (e: React.MouseEvent) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
          e.preventDefault()
          navigate(href)
        }
      : undefined
  return (
    <a className="btn" href={href} onClick={onClick} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {children}
    </a>
  )
}
