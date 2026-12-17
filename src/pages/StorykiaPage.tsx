import type { MouseEvent } from 'react'
import { base, goHome } from '../route'
import storykia from '../assets/images/storykia.gif'
import concept1Img from '../assets/images/storykia/concept-1.gif'
import concept2Img from '../assets/images/storykia/concept-2.gif'
import keyFindingsImg from '../assets/images/storykia/key-findings.png'
import scenariosImg from '../assets/images/storykia/scenarios.jpg'
import journeySketchImg from '../assets/images/storykia/journey-sketch.jpg'
import observationImg from '../assets/images/storykia/observation.jpg'
import writeupImg from '../assets/images/storykia/writeup.jpg'
import interview1Img from '../assets/images/storykia/interview-1.jpg'
import interview2Img from '../assets/images/storykia/interview-2.jpg'
import ideation1Img from '../assets/images/storykia/ideation-1.jpg'
import ideation2Img from '../assets/images/storykia/ideation-2.jpg'
import iterationsImg from '../assets/images/storykia/iterations.jpg'
import paperImg from '../assets/images/storykia/paper.jpg'
import feelsLikeImg from '../assets/images/storykia/feels-like.jpg'
import journeyImg from '../assets/images/storykia/journey.jpg'
import iteration2Img from '../assets/images/storykia/iteration-2.jpg'
import additionsImg from '../assets/images/storykia/additions.jpg'
import InlineLink from '../components/InlineLink'
import './ClearPathPage.css'
// Reuses the cp- styles from ClearPathPage.css so all case studies share one layout.
// Image slots without artwork render as placeholders until real images are added.
type Item = [string, string]
const toc = [
  ['overview', 'Overview'], ['research', 'Research'], ['design', 'Design'], ['prototypes', 'Prototypes'], ['reflection', 'Reflection'],
]
const Img = ({ label, src, maxWidth }: { label: string; src: string; maxWidth?: number }) => (
  <img className="cp-img" src={src} alt={label} loading="lazy" style={maxWidth ? { maxWidth, marginInline: 'auto' } : undefined} />
)
const Grid = ({ items, maxWidth }: { items: [string, string][]; maxWidth?: number }) => (
  <div className="cp-g" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', alignItems: 'center' }}>
    {items.map(([l, src]) => <Img key={l} label={l} src={src} maxWidth={maxWidth} />)}
  </div>
)
const Trio = ({ items }: { items: Item[] }) => (
  <div className="cp-trio">
    {items.map(([h, p]) => (
      <div className="cp-mi" key={h}><h4>{h}</h4><p>{p}</p></div>
    ))}
  </div>
)
export default function StorykiaPage() {
  const toHome = (e: MouseEvent) => {
    e.preventDefault()
    goHome()
  }
  const jump = (id: string) => (e: MouseEvent) => {
    e.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }
  return (
    <div className="cp-pg">
      <div className="cp-top">
        <span><a href={`${base}#projects`} onClick={toHome}>Projects</a> / <b>VUI Museum Kiosk</b></span>
        <span>Manvita Boyini</span>
      </div>
      <header className="cp-hero">
        <span className="cp-chip">Interactive museum kiosk · Graduate coursework</span>
        <h1>Storykia: a voice user interface kiosk for interactive, memorable museum experiences</h1>
        <div className="cp-meta">
          <div><span>Project</span>Team of 3</div>
          <div><span>Timeline</span>6 weeks</div>
          <div><span>Scope</span>Research, physical<br />prototyping</div>
          <div><span>My role</span>UX designer,<br />UX researcher</div>
        </div>
        <img className="cp-img" src={storykia} alt="Storykia voice user interface (VUI) museum kiosk prototype" width={1194} height={834} style={{ marginTop: 36, borderRadius: 24 }} />
      </header>
      <div className="cp-lay">
        <nav className="cp-toc" aria-label="On this page">
          {toc.map(([id, label]) => <a key={id} href={`#${id}`} onClick={jump(id)}>{label}</a>)}
        </nav>
        <main className="cp-main">
          <section className="cp-sec" id="overview" style={{ paddingTop: 8 }}>
            <p className="cp-eb">Overview</p>
            <h2>How might we leave a lasting impression with a conversational, voice-based museum kiosk?</h2>
            <p className="cp-l">Museums offer engaging ways to explore history, civilizations, cultures, and art. But the experience often ends when visitors leave, making it difficult to retain what they've learned.</p>
            <p className="cp-l">Our goal was to connect the past, present, and future through an interactive kiosk. We chose a voice user interface (VUI) to make the experience more accessible, engaging, and immersive.</p>
            <div className="cp-call">3 prototype stages in 6 weeks: paper, feels-like, and works-like.</div>
            <Trio items={[
              ['Observe', 'Watched visitors and interviewed staff at a museum of art.'],
              ['Prototype', 'Paper, then a cardboard prototype built to scale, then a works-like version.'],
              ['Test', 'Wizard of Oz simulated a voice-based kiosk in a real museum setting.'],
            ]} />
            <p className="cp-l">This graduate school project focused on developing rapid prototyping skills. We kept the design process simple, prioritizing material selection and quick iteration cycles to create a prototype that looked and worked like the intended product. We began by defining the design problem.</p>
            <Grid items={[['Storykia voice kiosk concept: choosing a conversational guide', concept1Img], ['Storykia voice kiosk concept: putting on the headphones', concept2Img]]} />
          </section>

          <section className="cp-sec" id="research">
            <p className="cp-eb">Research</p>
            <h2>Observing visitors revealed where and why they disengage</h2>
            <p className="cp-l">We focused on observing how visitors naturally interact with the existing museum experience.</p>
            <h3>1. User observation: Artifact descriptions fail to engage visitors</h3>
            <p className="cp-l">We observed visitors at the Eskenazi Museum of Art as they explored artifacts and paintings. We noticed that the descriptions often failed to capture their interest or encourage deeper engagement.</p>
            <Grid items={[['Visitors looking at paintings during museum experience research', observationImg], ['An artwork write-up beside a painting', writeupImg]]} />
            <Img label="Key findings and design recommendations from observation" src={keyFindingsImg} />
            <h3>2. Staff interviews: Visitors hesitate to approach museum staff</h3>
            <p className="cp-l">We interviewed museum staff to understand how visitors interact with the exhibits. Two things stood out:</p>
            <Trio items={[
              ['Visitors avoid staff', 'Staff noticed that visitors tend to shy away from interacting with them.'],
              ['Hidden knowledge', "Visitors don't realize how much they could learn by talking to staff."],
            ]} />
            <Grid items={[['Interview with museum staff', interview1Img], ['Interview with museum staff, second shot', interview2Img]]} />
            <h3>3. Journey map: Extending the experience beyond the museum visit</h3>
            <p className="cp-l">Interviews and observations informed an experimental visitor journey. Visitors receive an NFC card at the entrance and scan it at kiosks beside each painting to access an immersive presentation on a holographic screen. At the end of their visit, they return the card and choose a personalized Polaroid or themed postcard as a keepsake.</p>
            <Img label="User journey sketch" src={journeySketchImg} />
          </section>

          <section className="cp-sec" id="design">
            <p className="cp-eb">Design</p>
            <h2>The kiosk should highlight the artwork, not compete with it</h2>
            <h3>Initial ideation: what we kept and cut</h3>
            <p className="cp-l">Our initial concepts explored several ways to make the experience interactive, including a draw-on-screen feature, hands-on kits, an adjustable screen or projector, visitor-to-visitor interactions, and a wall-mounted display that doubles as a digital painting.</p>
            <Trio items={[
              ['Cut: too artistic', 'Overly artistic features would pull attention from the artifacts.'],
              ['Cut: portal kiosk', 'Detecting people was technically hard to build.'],
              ['Cut: adjustable screens', 'Visitors vary in height and motor ability, so this was less feasible.'],
            ]} />
            <Grid items={[['Initial ideation sketches', ideation1Img], ['Team sketches of the kiosk form', ideation2Img]]} />
            <h3>Key features: voice plus a way to look closer</h3>
            <p className="cp-l">We initially envisioned a voice-only experience. However, interviews and observations led us to expand the concept to include a screen for voice-guided storytelling and an interactive device that lets visitors explore artifacts more closely.</p>
            <p className="cp-l">We developed three iterations of the concept using shared materials and components, with each version offering different functionality.</p>
            <Img label="Kiosk iterations" src={iterationsImg} maxWidth={560} />
          </section>

          <section className="cp-sec" id="prototypes">
            <p className="cp-eb">Prototypes</p>
            <h2>Three prototype stages showed our progress and our limits</h2>
            <h3>1. Paper prototype: cheap and fast</h3>
            <p className="cp-l">We built a rough version from scrap material. We sketched the user flow, made paper 3D models of the kiosk's ergonomics, and used cards as screens, with paper, popsicle sticks, and glue holding it together.</p>
            <Img label="Paper prototype" src={paperImg} maxWidth={560} />
            <div className="cp-call">The lesson: we hadn't thought through information architecture, so our testing kept pausing. We needed to polish the kiosk's content and detail the user flow.</div>
            <h3>2. "Feels like" prototype: built to scale</h3>
            <p className="cp-l">We built a low-fidelity version from discarded cardboard boxes, to scale, to mimic using the real product. With Wizard of Oz, we simulated a voice-based kiosk in a museum setting.</p>
            <Img label="Feels-like cardboard prototype" src={feelsLikeImg} />
            <h3>About the prototype</h3>
            <Trio items={[
              ['Physical card', 'Starts the session and stores preferences for the next machine.'],
              ['Interactive screen', 'Lets users talk to a character directly and set accessibility settings.'],
              ['Hardware', 'Headphones for privacy and immersion. A polaroid as a keepsake.'],
            ]} />
            <Trio items={[
              ['Cardboard', "The kiosk's form, screen border, and card scanner."],
              ['Paper', 'Character creation and user screens.'],
              ['Scale', 'Height 98 cm, width 50 cm, breadth 43 cm.'],
            ]} />
            <Img label="User journey with the prototype" src={journeyImg} />
            <h3>What we'd test next</h3>
            <Trio items={[
              ['Hologram', 'Test it at a smaller scale, then decide whether to keep it.'],
              ['Form', 'Check whether the product works the same without it.'],
              ['More interactions', 'Try simple games and mini-interactions.'],
              ['Functionality', 'Interactive cards and headphones.'],
              ['User journey', 'Refine the flow.'],
            ]} />
            <p className="cp-l">We assume each museum segment has one to three kiosks. Users pick their own character and tour guide to build a relationship, and the guide changes appearance with each segment's theme. The character lets users choose a topic they're curious about or recommends one. Finally, the kiosk makes a souvenir, and the card saves their preferences for the next kiosk.</p>
            <h3>3. "Works like" prototype: how it functions</h3>
            <p className="cp-l">This version focused on the technical side so users could feel how the final product works. We added digital interaction screens and the VR character, and used multiple tablet screens for an immersive experience.</p>
            <Grid items={[['Works-like prototype, iteration 2', iteration2Img], ['Key additions: hologram and interactive screen', additionsImg]]} maxWidth={360} />
            <Img label="User interaction scenarios" src={scenariosImg} />
          </section>

          <section className="cp-sec" id="reflection">
            <p className="cp-eb">Reflection</p>
            <h2>What I learned</h2>
            <Trio items={[
              ['Prototyping builds empathy', 'Several stages helped the team empathize with users and refine the final experience.'],
              ['Letting go of perfectionism', "With an architecture background, I wanted every model exact. This project taught me a low-fidelity prototype doesn't have to be perfect. We're testing features, and the process is iterative."],
              ['Spontaneity', "The VUI software we planned to use didn't work out, so we simulated the kiosk with Wizard of Oz instead."],
            ]} />
            <p className="cp-l" style={{ marginTop: 32 }}>More case studies are on my <InlineLink to="">portfolio homepage</InlineLink>, including <InlineLink to="clearpath">ClearPath</InlineLink>, an accessible AR navigation app.</p>
          </section>
        </main>
      </div>
      <footer className="cp-foot">
        <span>© Manvita Boyini</span>
        <span style={{ display: 'flex', gap: 20 }}>
          <a href="https://www.behance.net/Manvita_Boyini" target="_blank" rel="noopener noreferrer">Behance</a>
          <a href="https://medium.com/@manvitaboyini" target="_blank" rel="noopener noreferrer">Medium</a>
          <a href="https://www.linkedin.com/in/manvita-boyini-440936213/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </span>
      </footer>
    </div>
  )
}
