import type { CSSProperties, MouseEvent, ReactNode } from 'react'
import { base, goHome } from '../route'
import cover from '../assets/images/cloud2.mp4'
import problem from '../assets/images/brewcontent/fe0c0bdd.png'
import kpi from '../assets/images/brewcontent/78e8ec02.png'
import productDemo from '../assets/images/brewcontent/ce3c707c.gif'
import wireframes from '../assets/images/brewcontent/5a145230.gif'
import creation from '../assets/images/brewcontent/0ddde4f7.gif'
import versions from '../assets/images/brewcontent/8d40643e.gif'
import ios1 from '../assets/images/brewcontent/92cb3b4b.gif'
import ios2 from '../assets/images/brewcontent/5834c728.gif'
import './ClearPathPage.css'
// Reuses the cp- styles from ClearPathPage.css so both case studies share one layout.
type Item = [string, string]
const toc = [
  ['overview', 'Overview'], ['problem', 'Problem'], ['solution', 'Solution'], ['process', 'Design process'],
  ['wireframing', 'Wireframing'], ['final', 'Final design'], ['reflection', 'Reflection'],
]
const Img = ({ src, alt, style }: { src: string; alt: string; style?: CSSProperties }) => (
  <img className="cp-img" src={src} alt={alt} loading="lazy" style={style} />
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
export default function BrewContentPage() {
  const toHome = (e: MouseEvent) => {
    e.preventDefault()
    goHome()
  }
  const jump = (id: string) => (e: MouseEvent) => {
    e.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }
  return (
    <div className="cp-pg bc">
      <div className="cp-top">
        <span><a href={`${base}#projects`} onClick={toHome}>Projects</a> / <b>AI Marketing Tool</b></span>
        <span>Manvita Boyini</span>
      </div>
      <header className="cp-hero">
        <span className="cp-chip">AI marketing tool · Desktop web + iOS</span>
        <h1>One workspace for creators to ideate, create, and preview social posts</h1>
        <div className="cp-meta">
          <div><span>Team</span>Manvita Boyini<br />(sole designer)</div>
          <div><span>Timeline</span>4 months</div>
          <div><span>Scope</span>Product design<br />UI design</div>
          <div><span>My role</span>Led 0-to-1 design,<br />prototyped interactions</div>
        </div>
        <video className="cp-video" src={cover} aria-label="BrewContent workspace" autoPlay muted loop playsInline preload="metadata" style={{ marginTop: 36, borderRadius: 0 }} />
      </header>
      <div className="cp-lay">
        <nav className="cp-toc" aria-label="On this page">
          {toc.map(([id, label]) => <a key={id} href={`#${id}`} onClick={jump(id)}>{label}</a>)}
        </nav>
        <main className="cp-main">
          <section className="cp-sec" id="overview" style={{ paddingTop: 8 }}>
            <p className="cp-eb">Overview</p>
            <h2>How can creators ideate, create, and preview social posts in one place?</h2>
            <p className="cp-l">Creating social content is often a fragmented process. Creators switch between multiple tools to brainstorm ideas, generate visuals, write captions, and format posts, each with a different interface and workflow.</p>
            <div className="cp-call" style={{ background: '#4E3F72', display: 'flex', gap: 24, alignItems: 'center', flexWrap: 'wrap' }}>
              <b style={{ fontSize: 56, lineHeight: 1, letterSpacing: '-.03em', fontWeight: 600, color: '#fff' }}>40%</b>
              <span style={{ fontSize: 17, fontWeight: 400, maxWidth: 460, color: '#fff' }}>fewer clicks across core tasks like content generation and export.</span>
            </div>
            <div className="cp-mi" style={{ marginTop: 8 }}>
              <h4>My role</h4>
              <p>I led the end-to-end design of a unified desktop web workspace and its iOS companion app. I defined the work around KPIs, built prototypes, created the design system, and designed the screens.</p>
            </div>
            <Trio items={[
              ['Define', 'Anchor every flow to a KPI for activation, retention, or engagement.'],
              ['Design', 'Low- to high-fidelity wireframes, tested as interactive prototypes.'],
              ['Ship', 'A Figma design system powering desktop and iOS.'],
            ]} />
          </section>

          <section className="cp-sec" id="problem">
            <p className="cp-eb">Problem</p>
            <h2>Creators lose time and creative momentum stitching together disconnected tools.</h2>
            <Trio items={[
              ['Lost momentum', 'Every tool switch means relearning an interface, moving files, and reformatting.'],
              ['Errors and rework', 'Ideas, assets, and copy live apart, so assembling them by hand invites inconsistencies.'],
              ['Late surprises', "Creators can't see how a post looks until the end, so fixes are costly."],
            ]} />
            <More>Switching between disconnected tools slows creators down, disrupts their workflow, and makes it harder to produce quality content consistently. For frequent and emerging creators alike, these inefficiencies can lead to frustration, burnout, and difficulty getting started.</More>
            <Img src={problem} alt="BrewContent problem statement: creators juggle disconnected tools" style={{ marginTop: 20 }} />
          </section>

          <section className="cp-sec" id="solution">
            <p className="cp-eb">Solution</p>
            <h2>BrewContent turns a multi-tool process into one streamlined workspace.</h2>
            <p className="cp-l">The design centers on three moments, anchored in persona intelligence.</p>
            <Trio items={[
              ['Define an audience once', 'The profile drives automatic, persona-informed content generation.'],
              ['Iterate side by side', 'Compare multiple content versions to explore ideas quickly.'],
              ['Preview before export', 'See exactly how a post renders on-platform, closing the loop to publishing.'],
            ]} />
            <More>Through journey mapping and task-flow analysis, I restructured the information architecture around these moments instead of tool-based silos. That reduces cognitive load and compresses a multi-tool, multi-step process into one path from idea to export.</More>
            <Img src={productDemo} alt="BrewContent product walkthrough" style={{ marginTop: 24 }} />
            <p style={{ marginTop: 24 }}>
              <a className="cp-btn" href="https://brewcontent.ai/" target="_blank" rel="noopener noreferrer">Visit the live site →</a>
            </p>
          </section>

          <section className="cp-sec" id="process">
            <p className="cp-eb">Design process</p>
            <h2>Every user flow was designed around clear, measurable KPIs.</h2>
            <p className="cp-l">BrewContent evolved from an internal marketing tool into a consumer-facing product. Working in Agile sprints with product managers and engineers, I designed user flows focused on driving measurable improvements across key product metrics.</p>
            <Trio items={[
              ['Define the KPI', 'Activation, retention, and platform engagement set the target for each flow.'],
              ['Prototype toward it', 'Interactive prototypes pressure-tested navigation and information architecture.'],
              ['Validate and refine', 'Cross-functional review, then post-launch data.'],
            ]} />
            <Img src={kpi} alt="KPIs lead to actionable design" style={{ marginTop: 20 }} />
            <More>This iterative loop simplified multi-step flows and contributed to a 40% reduction in clicks across core tasks. To support the pace across desktop and iOS, I built a scalable Figma design system with variables, Auto Layout, and reusable components, so consistency and accessibility held up as flows were restructured sprint over sprint.</More>
            <div className="cp-call" style={{ background: '#4E3F72', color: '#fff' }}>Design principle: output should never feel generic. Every flow preserves the user's sense of identity and creative ownership, even as generation gets faster.</div>
          </section>

          <section className="cp-sec" id="wireframing">
            <p className="cp-eb">Wireframing</p>
            <h2>Wireframes validated user flows and functionality before moving into visual design.</h2>
            <p className="cp-l">Without research to validate assumptions, wireframes were the main tool for deciding whether a flow was ready for high fidelity. They went through several sprint iterations, reviewed with PMs and engineers to catch structural issues early.</p>
            <Img src={wireframes} alt="BrewContent home screen wireframe" style={{ margin: '24px 0' }} />
          </section>

          <section className="cp-sec" id="final">
            <p className="cp-eb">Final design</p>
            <h2>The final design focused on solving for these KPIs.</h2>
            <h3>Getting creators to their first export, faster.</h3>
            <p className="cp-l">The original creation process involved too many steps and unnecessary decisions. I simplified it into one streamlined flow, taking creators from entering a prompt to receiving their generated content with fewer clicks and less navigation.</p>
            <p className="cp-l">Since audience profiles directly influence content quality, I also made onboarding shorter and more guided, helping creators set up their profiles quickly and get to content creation sooner.</p>
            <Img src={productDemo} alt="BrewContent home screen final design" style={{ margin: '24px 0' }} />
            <h3>Version history as a creative safety net.</h3>
            <p className="cp-l">Content generation is an iterative process, so creators need the freedom to experiment without losing previous versions. The history view keeps all iterations accessible, allowing creators to compare earlier versions with their latest output.</p>
            <p className="cp-l">To build trust in AI-generated content, I designed a preview screen that shows exactly how posts will look when published, helping creators feel confident before sharing.</p>
            <Img src={creation} alt="Version history" style={{ margin: '24px 0' }} />
            <h3>One design system, two platforms.</h3>
            <p className="cp-l">I built a scalable Figma design system using variables, Auto Layout, and reusable components to maintain consistent visuals and interactions across desktop and iOS while ensuring a similar experience on both platforms.</p>
            <Img src={versions} alt="Desktop templates screen" style={{ margin: '24px 0' }} />
            <div style={{ display: 'flex', gap: 20, justifyContent: 'space-between', flexWrap: 'wrap', margin: '24px 0' }}>
              <Img src={ios1} alt="BrewContent iOS app screen" style={{ width: 'min(100%, 240px)' }} />
              <Img src={ios2} alt="BrewContent iOS app screen" style={{ width: 'min(100%, 240px)' }} />
            </div>
          </section>

          <section className="cp-sec" id="reflection">
            <p className="cp-eb">Reflection</p>
            <h2>What I learned</h2>
            <Trio items={[
              ['Metric literacy has limits', "Working with product KPIs strengthened my ability to translate business goals into design decisions. It also taught me the importance of balancing quantitative metrics with qualitative user research to create more informed, user-centered experiences."],
              ['Sole designer, own your checkpoints', 'Owning the design process end-to-end strengthened my ability to adapt across strategy, prototyping, and visual design. It also taught me to build in regular checkpoints, validate decisions against project goals, and independently evaluate edge cases.'],
              ['A design system is communication', 'Building a scalable design system taught me that consistency goes beyond visuals. It creates a shared reference for designers, engineers, and PMs, making cross-platform collaboration and decision-making faster and easier.'],
            ]} />
          </section>
        </main>
      </div>
      <footer className="cp-foot">
        <span>© Manvita Boyini</span>
        <span style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
          <a href="https://brewcontent.ai/" target="_blank" rel="noopener noreferrer">brewcontent.ai</a>
          <a href="https://www.behance.net/Manvita_Boyini" target="_blank" rel="noopener noreferrer">Behance</a>
          <a href="https://medium.com/@manvitaboyini" target="_blank" rel="noopener noreferrer">Medium</a>
          <a href="https://www.linkedin.com/in/manvita-boyini-440936213/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </span>
      </footer>
    </div>
  )
}
