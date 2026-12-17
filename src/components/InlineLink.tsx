import type { MouseEvent, ReactNode } from 'react'
import { base, navigate, goHome } from '../route'

/** Crawlable internal link that navigates inside the app without a full page reload. */
export default function InlineLink({ to, children }: { to: string; children: ReactNode }) {
  const href = to === '' ? `${base}#projects` : `${base}projects/${to}/`
  const onClick = (e: MouseEvent) => {
    e.preventDefault()
    if (to === '') goHome()
    else navigate(href)
  }
  return <a href={href} onClick={onClick}>{children}</a>
}
