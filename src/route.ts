/** Path-based routing for project pages, so each case study has its own crawlable URL. */
export const base = import.meta.env.BASE_URL

/** Returns the project slug for the current URL, or null on the homepage. Old #/projects/slug links still work. */
export function currentSlug(): string | null {
  const path = window.location.pathname.startsWith(base) ? window.location.pathname.slice(base.length) : ''
  const fromPath = path.match(/^projects\/([^/]+)\/?$/)
  if (fromPath) return fromPath[1]
  const fromHash = window.location.hash.match(/^#\/projects\/([^/]+)$/)
  return fromHash ? fromHash[1] : null
}

export function navigate(url: string) {
  window.history.pushState(null, '', url)
  window.dispatchEvent(new PopStateEvent('popstate'))
}

/** Back to the homepage Projects section. */
export function goHome() {
  navigate(`${base}#projects`)
  setTimeout(() => document.getElementById('projects')?.scrollIntoView(), 50)
}
