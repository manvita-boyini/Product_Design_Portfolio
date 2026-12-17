import { useEffect, useState } from 'react'
import { initParallax } from './parallax'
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

export default function App() {
  const [route, setRoute] = useState(() => window.location.hash)
  useEffect(() => {
    const onHash = () => {
      setRoute(window.location.hash)
      if (window.location.hash.startsWith('#/')) window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  const onClearPath = route === '#/projects/clearpath'
  const onBrew = route === '#/projects/ai-marketing-tool'
  const onSlack = route === '#/projects/safety-in-slack-ai'
  const onScribble = route === '#/projects/scribble-pet'
  const onSleepy = route === '#/projects/sleepy'
  const onStorykia = route === '#/projects/storykia'
  useEffect(() => (onClearPath || onBrew || onSlack || onScribble || onSleepy || onStorykia ? undefined : initParallax()), [onClearPath, onBrew, onSlack, onScribble, onSleepy, onStorykia])
  if (onClearPath) return <ClearPathPage />
  if (onBrew) return <BrewContentPage />
  if (onSlack) return <SlackAiPage />
  if (onScribble) return <ScribblePetPage />
  if (onSleepy) return <SleepyPage />
  if (onStorykia) return <StorykiaPage />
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
