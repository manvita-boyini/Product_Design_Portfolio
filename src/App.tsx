import { useEffect, useState } from 'react'
import { initParallax } from './parallax'
import { currentSlug } from './route'
import { applySeo } from './data/seo'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Projects from './components/Projects'
import DesignPhilosophy from './components/DesignPhilosophy'
import Play from './components/Play'
import ClosingBand from './components/ClosingBand'
import Footer from './components/Footer'
import ClearPathPage from './pages/ClearPathPage'
import BrewContentPage from './pages/BrewContentPage'
import SlackAiPage from './pages/SlackAiPage'
import ScribblePetPage from './pages/ScribblePetPage'
import SleepyPage from './pages/SleepyPage'
import StorykiaPage from './pages/StorykiaPage'

const projectPages: Record<string, () => React.JSX.Element> = {
  clearpath: ClearPathPage,
  'ai-marketing-tool': BrewContentPage,
  'safety-in-slack-ai': SlackAiPage,
  'scribble-pet': ScribblePetPage,
  sleepy: SleepyPage,
  storykia: StorykiaPage,
}
export default function App() {
  const [slug, setSlug] = useState(currentSlug)
  useEffect(() => {
    const onRoute = () => {
      const next = currentSlug()
      setSlug(next)
      if (next) window.scrollTo(0, 0)
    }
    window.addEventListener('popstate', onRoute)
    window.addEventListener('hashchange', onRoute)
    return () => {
      window.removeEventListener('popstate', onRoute)
      window.removeEventListener('hashchange', onRoute)
    }
  }, [])
  const Page = slug ? projectPages[slug] : undefined
  useEffect(() => { applySeo(Page && slug ? slug : 'home') }, [Page, slug])
  useEffect(() => (Page ? undefined : initParallax()), [Page])
  if (Page) return <Page />
  return (
    <div className="wrap">
      <Nav />
      <main>
        <Hero />
        <Projects />
        <DesignPhilosophy />
        <Play />
        <ClosingBand />
      </main>
      <Footer />
    </div>
  )
}
