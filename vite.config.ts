import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { pages, projectSlugs, renderHead, SITE_URL } from './src/data/seo'

const START = '<!-- seo:start -->'
const END = '<!-- seo:end -->'

/**
 * Emits a static HTML file per project (dist/projects/<slug>/index.html) with
 * its own title, description, canonical and Open Graph tags, plus sitemap.xml.
 * Crawlers get unique, indexable URLs without having to run the app first.
 */
function seoPages(): Plugin {
  return {
    name: 'seo-pages',
    enforce: 'post',
    generateBundle(_options, bundle) {
      const index = bundle['index.html']
      if (!index || index.type !== 'asset') return
      const html = String(index.source)
      const from = html.indexOf(START)
      const to = html.indexOf(END)
      if (from === -1 || to === -1) throw new Error('index.html is missing the seo:start / seo:end markers')
      for (const slug of projectSlugs) {
        const page = pages[slug]
        const out = html.slice(0, from + START.length) + '\n' + renderHead(page) + '\n' + html.slice(to)
        this.emitFile({ type: 'asset', fileName: `${page.path}index.html`, source: out })
      }
      const urls = Object.values(pages).map((p) => `  <url><loc>${SITE_URL}${p.path}</loc></url>`).join('\n')
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), seoPages()],
  base: '/Product_Design_Portfolio/',
})
