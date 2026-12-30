/**
 * Single source of truth for page metadata.
 * Used at build time (vite.config.ts writes a static HTML file per project, so
 * crawlers see unique tags without running JavaScript) and at runtime (App.tsx
 * keeps the tags in sync when you navigate inside the app).
 *
 * The home block in index.html is generated from `pages.home`. If you edit the
 * home copy here, update the block between the seo:start / seo:end comments too.
 */
export const SITE_URL = 'https://manvita-boyini.github.io/Product_Design_Portfolio/'
export const SITE_NAME = 'Manvita Boyini'

export interface PageSeo {
  title: string
  description: string
  /** Path relative to the site root. '' is the homepage. */
  path: string
  /** Image path relative to the site root (1200x630). */
  image: string
  imageAlt: string
  type: 'website' | 'article'
}

export const pages: Record<string, PageSeo> = {
  home: {
    title: 'Manvita Boyini Design Portfolio',
    description:
      'Portfolio of Manvita Boyini, a Product Designer in Houston. Case studies in accessibility, responsible AI, K–12 EdTech, voice interfaces and AI-powered products.',
    path: '',
    image: 'og/home.jpg',
    imageAlt: 'Portrait of Manvita Boyini, Product Designer',
    type: 'website',
  },
  clearpath: {
    title: 'ClearPath: Accessible AR Navigation for Neurodiverse Users | Manvita Boyini',
    description:
      'Inclusive design case study of ClearPath, a sensory-aware AR navigation app for neurodiverse adults with Level 1 autism, built for independence and lower anxiety.',
    path: 'projects/clearpath/',
    image: 'og/clearpath.jpg',
    imageAlt: 'ClearPath accessible AR navigation app screens for neurodiverse users',
    type: 'article',
  },
  'safety-in-slack-ai': {
    title: 'Safety in Slack AI: Responsible AI, Transparency & Data Privacy | Manvita Boyini',
    description:
      'Salesforce-sponsored case study on responsible, human-centered AI: speculative concepts for AI transparency, data privacy and user control in Slack AI for students.',
    path: 'projects/safety-in-slack-ai/',
    image: 'og/safety-in-slack-ai.jpg',
    imageAlt: 'Safety in Slack AI privacy alert concepts for students',
    type: 'article',
  },
  'ai-marketing-tool': {
    title: 'AI Marketing Tool: Generative AI UX Case Study | Manvita Boyini',
    description:
      'Case study of BrewContent, a creator-first generative AI workspace where Gen Z users ideate, create and preview images, video and text for social posts.',
    path: 'projects/ai-marketing-tool/',
    image: 'og/ai-marketing-tool.jpg',
    imageAlt: 'BrewContent AI marketing tool workspace',
    type: 'article',
  },
  'scribble-pet': {
    title: 'Scribble Pet: Educational Game Design Case Study | Manvita Boyini',
    description:
      'UX case study of Scribby, an educational game that helps beginners learn a Wacom drawing tablet and build muscle memory through play.',
    path: 'projects/scribble-pet/',
    image: 'og/scribble-pet.jpg',
    imageAlt: 'Scribble Pet educational drawing game',
    type: 'article',
  },
  sleepy: {
    title: 'Sleepy: Sleep and Wellness Mobile App UX Case Study | Manvita Boyini',
    description:
      'UX case study of Sleepy, a mobile app for people with insomnia, with calming melodies, guided meditations and exercises to wind down before bed.',
    path: 'projects/sleepy/',
    image: 'og/sleepy.jpg',
    imageAlt: 'Sleepy sleep and wellness app screens',
    type: 'article',
  },
  storykia: {
    title: 'Storykia: Voice UI & Conversational Museum Kiosk Case Study | Manvita Boyini',
    description:
      'Voice user interface (VUI) case study of Storykia, an interactive museum kiosk that combines conversational voice interaction with a holographic display, prototyped in three stages.',
    path: 'projects/storykia/',
    image: 'og/storykia.jpg',
    imageAlt: 'Storykia voice user interface (VUI) museum kiosk prototype',
    type: 'article',
  },
}

export const projectSlugs = Object.keys(pages).filter((k) => k !== 'home')

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: SITE_NAME,
  jobTitle: 'Product Designer',
  url: SITE_URL,
  address: { '@type': 'PostalAddress', addressLocality: 'Houston', addressRegion: 'TX', addressCountry: 'US' },
  sameAs: [
    'https://www.linkedin.com/in/manvita-boyini-440936213/',
    'https://www.behance.net/Manvita_Boyini',
    'https://medium.com/@manvitaboyini',
  ],
}

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Manvita Boyini Design Portfolio',
  alternateName: ['Manvita Boyini', 'Manvita Boyini Portfolio'],
  url: SITE_URL,
}
/** The managed block of head tags for one page (everything except charset, viewport and the Search Console tag). */
export function renderHead(p: PageSeo, withJsonLd = p.path === ''): string {
  const url = SITE_URL + p.path
  const image = SITE_URL + p.image
  const lines = [
    `<title>${esc(p.title)}</title>`,
    `<meta name="description" content="${esc(p.description)}" />`,
    `<meta name="robots" content="index, follow" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="${p.type}" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:title" content="${esc(p.title)}" />`,
    `<meta property="og:description" content="${esc(p.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(p.imageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(p.title)}" />`,
    `<meta name="twitter:description" content="${esc(p.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
  ]
  if (withJsonLd) {
    lines.push(`<script type="application/ld+json">${JSON.stringify(websiteJsonLd)}</script>`)
    lines.push(`<script type="application/ld+json">${JSON.stringify(personJsonLd)}</script>`)
  }
  return lines.join('\n')
}

/** Runtime sync for in-app navigation. Static HTML already carries the right tags on first load. */
export function applySeo(key: string) {
  const p = pages[key] ?? pages.home
  const url = SITE_URL + p.path
  const image = SITE_URL + p.image
  document.title = p.title
  const set = (sel: string, attr: string, value: string) =>
    document.head.querySelector(sel)?.setAttribute(attr, value)
  set('meta[name="description"]', 'content', p.description)
  set('link[rel="canonical"]', 'href', url)
  set('meta[property="og:type"]', 'content', p.type)
  set('meta[property="og:title"]', 'content', p.title)
  set('meta[property="og:description"]', 'content', p.description)
  set('meta[property="og:url"]', 'content', url)
  set('meta[property="og:image"]', 'content', image)
  set('meta[property="og:image:alt"]', 'content', p.imageAlt)
  set('meta[name="twitter:title"]', 'content', p.title)
  set('meta[name="twitter:description"]', 'content', p.description)
  set('meta[name="twitter:image"]', 'content', image)
}
