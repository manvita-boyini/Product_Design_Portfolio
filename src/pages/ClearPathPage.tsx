import type { CSSProperties, MouseEvent, ReactNode } from 'react'
import { base, goHome } from '../route'
import hero from '../assets/images/clearpath/42f32fd5.png'
import problem from '../assets/images/clearpath/432bb374.png'
import process from '../assets/images/clearpath/18556fb1.png'
import int1a from '../assets/images/clearpath/int1a.jpg'
import int1b from '../assets/images/clearpath/int1b.jpg'
import int1c from '../assets/images/clearpath/int1c.jpg'
import int1d from '../assets/images/clearpath/int1d.jpg'
import int2 from '../assets/images/clearpath/4849617f.png'
import int3 from '../assets/images/clearpath/e8884f40.jpg'
import aff1 from '../assets/images/clearpath/34299ffc.png'
import aff2 from '../assets/images/clearpath/e6513d6f.png'
import aff3 from '../assets/images/clearpath/c18a737a.png'
import needs from '../assets/images/clearpath/777933c8.png'
import c1 from '../assets/images/clearpath/cfc382dd.png'
import c2 from '../assets/images/clearpath/26e452ae.png'
import c3 from '../assets/images/clearpath/95920015.png'
import palette from '../assets/images/clearpath/b873085d.png'
import ui from '../assets/images/clearpath/fbcbc488.png'
import themes from '../assets/images/clearpath/d6a89831.png'
import home from '../assets/images/clearpath/56ce39c5.png'
import arGif from '../assets/images/clearpath/01691df8.gif'
import onb from '../assets/images/clearpath/1f6cca07.gif'
import sched from '../assets/images/clearpath/ebd861b1.gif'
import notes from '../assets/images/clearpath/f4fecc27.png'
import toggle from '../assets/images/clearpath/f8fb6995.png'
import alt from '../assets/images/clearpath/dc1d7e3e.png'
import testvid from '../assets/images/clearpath/fe588552.mp4'
import InlineLink from '../components/InlineLink'
import './ClearPathPage.css'

type Item = [string, string]
const toc = [
  ['overview', 'Overview'], ['solution', 'Solution'], ['flows', 'Core flows'], ['research', 'Research'],
  ['concepts', 'Concepts'], ['visual', 'Visual design'], ['testing', 'Testing'], ['reflection', 'Reflection'],
]

const Img = ({ src, alt, style, phone }: { src: string; alt: string; style?: CSSProperties; phone?: boolean }) => (
  <img className={phone ? 'cp-img cp-phone' : 'cp-img'} src={src} alt={alt} loading="lazy" style={style} />
)
const Trio = ({ items }: { items: Item[] }) => (
  <div className="cp-trio">
    {items.map(([h, p]) => (
      <div className="cp-mi" key={h}><h4>{h}</h4><p>{p}</p></div>
    ))}
  </div>
)
const More = ({ children }: { children: ReactNode }) => (
  <div className="cp-more"><p>{children}</p></div>
)

export default function ClearPathPage() {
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
        <span><a href={`${base}#projects`} onClick={toHome}>Projects</a> / <b>ClearPath</b></span>
        <span>Manvita Boyini</span>
      </div>

      <header className="cp-hero">
        <span className="cp-chip">Accessibility · Mobile · AR</span>
        <h1>Accessible navigation experiences that make wayfinding more inclusive for neurodiverse users</h1>
        <div className="cp-meta">
          <div><span>Collaborators</span>Falak Khurmi<br />Prangan Kashyap<br />Shreya Kohli</div>
          <div><span>Timeline</span>6 weeks</div>
          <div><span>Scope</span>Product design<br />User research</div>
          <div><span>My role</span>Concept lead,<br />interaction prototyping</div>
        </div>
        <Img src={hero} alt="ClearPath accessible AR navigation app cover, designed for neurodiverse adults" style={{ marginTop: 40 }} />
      </header>

      <div className="cp-lay">
        <nav className="cp-toc" aria-label="On this page">
          {toc.map(([id, label]) => <a key={id} href={`#${id}`} onClick={jump(id)}>{label}</a>)}
        </nav>
        <main className="cp-main">
          <section className="cp-sec" id="overview" style={{ paddingTop: 8 }}>
            <p className="cp-eb">Overview</p>
            <h2>How can navigation apps be more inclusive for neurodiverse users?</h2>
            <p className="cp-l">Our goal: design an accessible, inclusive navigation app for neurodiverse adults with Level 1 ASD that supports independence and lowers anxiety.</p>
            <Trio items={[
              ['Understand', 'Interviews with 4 users and 1 expert, plus papers and documentaries.'],
              ['Concept', 'Three ideas explored. AR navigation won.'],
              ['Test and iterate', 'Users tried the prototype. We shipped two improvements.'],
            ]} />
            <h3>Problem: maps assume everyone reads space the same way.</h3>
            <p className="cp-l">Traditional 2D maps can be difficult to understand, especially for people who struggle with spatial awareness. Unexpected route changes and missed turns can also create stress and anxiety, making independent navigation challenging.</p>
            <Img src={problem} alt="ClearPath problem statement: maps assume everyone reads space the same way" style={{ margin: '12px 0' }} />
            <More>ASD prevalence in the US has risen 178% since 2000. Individuals on the spectrum need a reliable, accessible way to navigate, but traditional apps fail to accommodate their needs, which hampers mobility and independence.</More>
            <h3>Opportunity: independence and consistency.</h3>
            <p className="cp-l">Two core values from our research shaped every decision.</p>
            <Trio items={[
              ['Independence', 'Empowers individuals to make independent decisions, navigate with confidence, and rely less on assistance from others.'],
              ['Consistency', 'Familiar routines create a sense of structure and predictability, helping reduce anxiety and make everyday navigation more comfortable.'],
              ['A real gap', 'Brain Power (AR) and Floreo (VR) focus on therapy and skill-building rather than helping individuals with ASD navigate real-world environments independently.'],
            ]} />
          </section>

          <section className="cp-sec" id="solution">
            <p className="cp-eb">Solution</p>
            <h2>Introducing ClearPath: an AR navigation guide that helps you get around town safely.</h2>
            <p className="cp-l">Instead of relying on traditional 2D maps, ClearPath uses augmented reality to provide real-time visual guidance, highlighting important landmarks, street signs, and traffic signals along the way.</p>
            <p className="cp-l">ClearPath is an accessible, sensory-aware mobile navigation app designed to help individuals with ASD navigate unfamiliar environments with greater confidence, independence, and ease.</p>
            <iframe className="cp-video" src="https://www.youtube-nocookie.com/embed/OuEwRlwlB58" title="ClearPath product walkthrough" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen loading="lazy" />
            <div className="cp-g" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', marginTop: 28 }}>
              <Img src={home} alt="ClearPath home screen" phone /><Img src={arGif} alt="ClearPath augmented reality (AR) navigation view with real-time visual guidance" phone /><Img src={notes} alt="ClearPath trip notes screen" phone />
            </div>
          </section>

          <section className="cp-sec" id="flows">
            <p className="cp-eb">Core flows</p>
            <h2>Four sensory-aware flows that build confidence before, during, and after a trip.</h2>
            <Img src={themes} alt="Three color themes of the final ClearPath design" style={{ margin: '12px 0' }} />
            <div className="cp-g" style={{ gridTemplateColumns: 'repeat(2,minmax(0,260px))', justifyContent: 'space-between', gap: '40px 20px' }}>
              {([
                [onb, 'Personalize', 'Customize sensory settings and share locations with trusted peers. A simple, minimal interface helps reduce visual clutter and prevent sensory overload.'],
                [sched, 'Plan ahead', 'Plan daily routines and upcoming trips in advance to create a sense of predictability. View important travel details for any selected date and time.'],
                [arGif, 'Navigate in AR', 'Choose routes based on footfall. Follow real-time AR guidance and access saved notes for a more familiar and comfortable journey.'],
                [notes, 'Capture moments', 'Save trip notes as text, photos, or audio to remember familiar landmarks and make future journeys easier.'],
              ] as const).map(([ph, h, p]) => (
                <div className="cp-fl" key={h}><Img src={ph} alt={`ClearPath ${h.toLowerCase()} screen`} phone /><h4>{h}</h4><p>{p}</p></div>
              ))}
            </div>
          </section>

          <section className="cp-sec" id="research">
            <p className="cp-eb">Research</p>
            <h2>We interviewed 5 people and analyzed existing trends</h2>
            <p className="cp-l">We focused on individuals with Level 1 ASD who navigate independently but may face learning challenges. We explored their daily travel experiences, navigation tools, and strategies they use to find their way.</p>
            <Img src={process} alt="Double Diamond design process" style={{ margin: '28px 0' }} />
            <div className="cp-g" style={{ gridTemplateColumns: 'repeat(3,minmax(0,1fr))' }}>
              <Img src={int1a} alt="User interview during ClearPath research" style={{ aspectRatio: '16 / 10', objectFit: 'cover' }} />
              <Img src={int1b} alt="User interview during ClearPath research" style={{ aspectRatio: '16 / 10', objectFit: 'cover' }} />
              <Img src={int1c} alt="User interview during ClearPath research" style={{ aspectRatio: '16 / 10', objectFit: 'cover' }} />
              <Img src={int1d} alt="User interview during ClearPath research" style={{ aspectRatio: '16 / 10', objectFit: 'cover' }} />
              <Img src={int2} alt="User interview during ClearPath research" style={{ aspectRatio: '16 / 10', objectFit: 'cover' }} />
              <Img src={int3} alt="User interview during ClearPath research" style={{ aspectRatio: '16 / 10', objectFit: 'cover' }} />
            </div>
            <h3>An affinity map turned research into themes.</h3>
            <p className="cp-l">Built from primary research (users and an expert) and secondary research (papers and documentaries).</p>
            <div className="cp-g" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))' }}>
              <Img src={aff1} alt="Affinity map: spatial perception" style={{ borderRadius: 0 }} /><Img src={aff2} alt="Affinity map: social behavior" style={{ borderRadius: 0 }} /><Img src={aff3} alt="Affinity map: routines and learning" style={{ borderRadius: 0 }} /></div>
            <Img src={needs} alt="User needs diagram" style={{ margin: '28px auto', maxWidth: 660 }} />
            <h3>Market analysis: therapy tools, not travel tools.</h3>
            <Trio items={[
              ['Brain Power', 'Empowered Brain uses AR smart glasses to provide real-time feedback and support for developing social skills.'],
              ['Floreo', 'Offers VR-based therapy to help individuals develop social communication, everyday living, and workplace skills.'],
            ]} />
            <div className="cp-mi cp-gap"><h4>Our gap</h4><p>Everyday navigation in the real world.</p></div>
          </section>

          <section className="cp-sec" id="concepts">
            <p className="cp-eb">Concepts</p>
            <h2>Three concepts, one direction.</h2>
            <div className="cp-g" style={{ gridTemplateColumns: '1fr' }}>
              <div className="cp-mi"><h4>1 · Practice game</h4><p>The game lets users practice daily tasks like cooking, laundry, and grocery shopping, making errors and learning through repetition.<span className="cp-fb"><b>Feedback:</b> The game should be used as a supplement to traditional learning methods, rather than a replacement so that users can apply the skills they learn to real-life situations.</span></p><Img src={c1} alt="Concept 1 storyboard" style={{ marginTop: 14 }} /></div>
              <div className="cp-mi"><h4>2 · AR navigation (chosen)</h4><p>The AR app guides users with ASD to their destination using audio and visual cues that adapt to the scenario, delivering information in small chunks to avoid overstimulation.<span className="cp-fb"><b>Feedback:</b> Sensory overload in busy or crowded environments should be considered. Users should have the ability to adjust settings or turn off certain features as needed.</span></p><Img src={c2} alt="Concept 2 storyboard" style={{ marginTop: 14 }} /></div>
              <div className="cp-mi"><h4>3 · Trip journal (chosen)</h4><p>The app lets users journal good and bad moments from their commutes to learn their routes and avoid unpleasant ones.<span className="cp-fb"><b>Feedback:</b> This acts as a tool to track user experiences and emotions in a meaningful way. Users might find the app helpful in recalling paths or routes they have taken, especially in unfamiliar environments, which can help to reduce anxiety or stress.</span></p><Img src={c3} alt="Concept 3 storyboard" style={{ marginTop: 14 }} /></div>
            </div>
            <h3>Why AR navigation?</h3>
            <Trio items={[
              ['Simpler to use', 'A more direct way to interact than a game or VR.'],
              ['Stays connected', "It doesn't isolate users from the world around them."],
              ['Adapts to context', 'Cues change with the scenario, in small chunks.'],
            ]} />
          </section>

          <section className="cp-sec" id="visual">
            <p className="cp-eb">Visual design</p>
            <h2>Soft, calm, dark colors help users focus for longer.</h2>
            <p className="cp-l">Research by GA Architects found calm, dark interiors help people with autism concentrate. We applied it to the app's palette.</p>
            <Trio items={[
              ['Calm palette', 'Soft, dark tones create a focused, soothing space.'],
              ['4.5:1+ contrast', 'Color sensitivity can trigger anxiety, so all text meets this ratio.'],
              ['Glassmorphism', 'A light, soft style during navigation reduces visual strain.'],
            ]} />
            <Img src={palette} alt="ClearPath color palette and typography" style={{ margin: '28px 0' }} />
            <Img src={ui} alt="ClearPath design principles" style={{ margin: '28px 0' }} />
          </section>

          <section className="cp-sec" id="testing">
            <p className="cp-eb">Testing</p>
            <h2>Users tried it, and told us what to fix.</h2>
            <p className="cp-l">First-time users tested the prototype. We acted on two pieces of feedback.</p>
            <div className="cp-g" style={{ gridTemplateColumns: 'repeat(2,minmax(0,260px))', justifyContent: 'space-between', gap: '40px 20px' }}>
              <div className="cp-fl"><Img src={alt} alt="ClearPath alternate routes screen" phone /><h4>Insight 1: users want options.</h4><p>We added alternate routes so users can choose how to reach a destination.</p></div>
              <div className="cp-fl"><Img src={toggle} alt="ClearPath toggle view screen that defocuses surrounding buildings" phone /><h4>Insight 2: buildings are distracting.</h4><p>A toggle view defocuses surroundings with monotone overlays, so users can focus on the task at hand.</p></div>
            </div>
            <h3>Watch users try it for the first time.</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 32, marginTop: 28 }}>
              <video className="cp-video" src={testvid} aria-label="Users trying ClearPath for the first time" controls playsInline preload="metadata" style={{ maxWidth: 360, aspectRatio: '506 / 888', margin: 0, flex: '0 0 auto', width: '100%' }} />
              <div className="cp-call" style={{ margin: 0, flex: "1 1 260px" }}>
                “You’re telling me, this app right here can like tell when there’s no cars and tell you to go? This is like something out of Harry Potter! Wow, this is cool!”
                <small>First-time tester</small>
              </div>
            </div>
          </section>

          <section className="cp-sec" id="reflection">
            <p className="cp-eb">Reflection</p>
            <h2>What I learned</h2>
            <Trio items={[
              ['No one-size-fits-all', 'ASD is diverse and complex, so personalized accommodations are necessary.'],
              ['Phones scale', 'People are more likely to have a phone than a service dog or other aids.'],
              ['Every element matters', 'Colors and components had to convey the message without overwhelming users.'],
            ]} />
            <h3>What's next</h3>
            <Trio items={[
              ['Validate more', 'Each person on the spectrum has unique needs, so we need further testing.'],
              ['Audio-first fallback', 'Where camera-based AR is unsafe, use guided audio with environmental analysis.'],
              ['More filters', 'Include disabilities commonly diagnosed alongside autism.'],
            ]} />
            <p className="cp-l" style={{ marginTop: 32 }}>More case studies are on my <InlineLink to="">portfolio homepage</InlineLink>, including <InlineLink to="storykia">Storykia</InlineLink>, a voice-based museum kiosk with accessibility settings.</p>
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
