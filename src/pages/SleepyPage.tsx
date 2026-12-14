import type { MouseEvent } from 'react'
import sleepy from '../assets/images/sleep.mp4'
import homeImg from '../assets/images/sleepy/home.gif'
import soundsImg from '../assets/images/sleepy/sounds.gif'
import processImg from '../assets/images/sleepy/process.png'
import studentsImg from '../assets/images/sleepy/students.png'
import professionalsImg from '../assets/images/sleepy/professionals.png'
import personaTaraImg from '../assets/images/sleepy/persona-tara.jpg'
import personaTanuImg from '../assets/images/sleepy/persona-tanu.jpg'
import journeyImg from '../assets/images/sleepy/journey.jpg'
import empathyImg from '../assets/images/sleepy/empathy.png'
import sitemapImg from '../assets/images/sleepy/sitemap.jpg'
import competitiveImg from '../assets/images/sleepy/competitive.png'
import headerMockupImg from '../assets/images/sleepy/header-mockup.jpg'
import uiImg from '../assets/images/sleepy/ui.jpg'
import hifiImg from '../assets/images/sleepy/hifi.jpg'
import featRatingImg from '../assets/images/sleepy/feat-rating.jpg'
import featSoundsImg from '../assets/images/sleepy/feat-sounds.jpg'
import featUnwindImg from '../assets/images/sleepy/feat-unwind.jpg'
import featChatImg from '../assets/images/sleepy/feat-chat.jpg'
import featRoutineImg from '../assets/images/sleepy/feat-routine.jpg'
import lofi1Img from '../assets/images/sleepy/lofi-1.jpg'
import lofi2Img from '../assets/images/sleepy/lofi-2.jpg'
import lofi3Img from '../assets/images/sleepy/lofi-3.jpg'
import lofi4Img from '../assets/images/sleepy/lofi-4.jpg'
import lofi5Img from '../assets/images/sleepy/lofi-5.jpg'
import lofi6Img from '../assets/images/sleepy/lofi-6.jpg'
import lofi7Img from '../assets/images/sleepy/lofi-7.jpg'
import homeScreen from '../assets/images/sleepy/home.png'
import './ClearPathPage.css'
// Reuses the cp- styles from ClearPathPage.css so all case studies share one layout.
type Item = [string, string]
const toc = [
  ['overview', 'Overview'], ['process', 'Process'], ['research', 'Research'], ['design', 'Design'], ['reflection', 'Reflection'],
]
const Ph = ({ label, src, maxWidth }: { label: string; src: string; maxWidth?: number }) => (
  <img className="cp-img" src={src} alt={label} loading="lazy" style={maxWidth ? { maxWidth } : undefined} />
)
const Trio = ({ items }: { items: Item[] }) => (
  <div className="cp-trio">
    {items.map(([h, p]) => (
      <div className="cp-mi" key={h}><h4>{h}</h4><p>{p}</p></div>
    ))}
  </div>
)
const Grid = ({ min, items, maxWidth }: { min: number; items: [string, string][]; maxWidth?: number }) => (
  <div className="cp-g" style={{ gridTemplateColumns: `repeat(auto-fit, minmax(${min}px, 1fr))`, alignItems: 'center' }}>
    {items.map(([l, src]) => <Ph key={l} label={l} src={src} maxWidth={maxWidth} />)}
  </div>
)
const features: Item[] = [
  ['1 · Rate your sleep', 'The app asks for a quality rating each morning and shows it at a glance on the home screen.'],
  ['2 · Custom sounds', 'Mix white noise with music or audiobooks to create your own sound.'],
  ['3 · Guided wind-down', 'Pick meditations and exercises in different lengths to fit your needs.'],
  ['4 · Anonymous chat', "Connect with other people who can't sleep. Talking can help some users relax."],
  ['5 · Bedtime routine', 'Set a routine and get reminders to follow it.'],
]
const featureShots: [string, string][] = [['Sleep rating on the home screen', featRatingImg], ['Sound mixer', featSoundsImg], ['Guided meditations', featUnwindImg], ['Anonymous chat', featChatImg], ['Bedtime routine', featRoutineImg]]
export default function SleepyPage() {
  const toHome = (e: MouseEvent) => {
    e.preventDefault()
    window.location.hash = '#projects'
    setTimeout(() => document.getElementById('projects')?.scrollIntoView(), 50)
  }
  const jump = (id: string) => (e: MouseEvent) => {
    e.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }
  return (
    <div className="cp-pg">
      <div className="cp-top">
        <span><a href="#projects" onClick={toHome}>Projects</a> / <b>Sleepy</b></span>
        <span>Manvita Boyini</span>
      </div>
      <header className="cp-hero">
        <span className="cp-chip">First UX project · Mobile app · Health</span>
        <h1>Sleepy: A wind-down app for people with insomnia</h1>
        <div className="cp-meta">
          <div><span>Project</span>Individual case study</div>
          <div><span>Timeline</span>4 weeks</div>
          <div><span>Scope</span>Research, UX, UI</div>
          <div><span>My role</span>UX designer,<br />UX researcher</div>
        </div>
        <video className="cp-video" src={sleepy} aria-label="Sleepy app demo" autoPlay muted loop playsInline preload="metadata" style={{ marginTop: 36 }} />
      </header>
      <div className="cp-lay">
        <nav className="cp-toc" aria-label="On this page">
          {toc.map(([id, label]) => <a key={id} href={`#${id}`} onClick={jump(id)}>{label}</a>)}
        </nav>
        <main className="cp-main">
          <section className="cp-sec" id="overview" style={{ paddingTop: 8 }}>
            <p className="cp-eb">Overview</p>
            <h2>How might we help people manage chronic insomnia while feeling more supported and less alone?</h2>
            <p className="cp-l" style={{ maxWidth: 'none' }}>Insomnia is a sleep disorder that makes it difficult to fall asleep, stay asleep, or wake up feeling rested, even when you have enough time to sleep. It can affect daily functioning, mood, and overall quality of life.</p>
            <div className="cp-call">10–30% of the general population experiences chronic insomnia.</div>
            <h3>The solution: Wind down, switch off, and connect</h3>
            <p className="cp-l" style={{ maxWidth: 'none' }}>Sleepy helps users calm their body and mind before bed with soothing sounds and guided activities. If sleep still won't come, they can chat with others who are awake too.</p>
            <Trio items={[
              ['Wind down', 'Soothing melodies, guided meditations, and exercises prepare body and mind for bed.'],
              ['Stay on track', "Rate each night's sleep and follow a bedtime routine with reminders."],
              ["You're not alone in this", 'Anonymous chats with others experiencing insomnia when sleep feels out of reach.'],
            ]} />
            <Ph label="Sleepy app screens" src={headerMockupImg} />
            <Grid min={150} items={[['Home screen animation', homeImg], ['Home screen', homeScreen], ['Sound mixer animation', soundsImg]]} maxWidth={260} />
            <h3>Why non-pharmaceutical?</h3>
            <p className="cp-l">Sedative-hypnotics are generally recommended only for short-term use due to potential side effects and dependence. Long-term insomnia management focuses more on relaxation techniques, healthy sleep habits, and stimulus control.</p>
            <p className="cp-l">Insomnia may not always be cured in the traditional sense, but it can often be effectively managed. The goal of treatment is to improve sleep quality, duration, and overall well-being.</p>
          </section>
          <section className="cp-sec" id="process">
            <p className="cp-eb">Design process</p>
            <h2>The waterfall process helped me learn each phase of UX design step by step</h2>
            <p className="cp-l">This was my very first UX project. I chose waterfall, a sequential approach, so I could teach myself what happens in each phase of a design project.</p>
            <Trio items={[
              ['Research', 'Competitive analysis, survey, personas, journey map, empathy map.'],
              ['Design', 'Site map, low- and high-fidelity wireframes, key features, UI.'],
              ['Reflect', "What I'd change with an iterative process and deeper research."],
            ]} />
            <Ph label="Process diagram" src={processImg} />
          </section>
          <section className="cp-sec" id="research">
            <p className="cp-eb">Research</p>
            <h2>Five methods gave a holistic view of users' pain points</h2>
            <p className="cp-l" style={{ maxWidth: 'none' }}>I picked methods to get the most out of user data while learning the process. Each one fed the next.</p>
            <h3>1. Competitive analysis: finding the gaps</h3>
            <p className="cp-l" style={{ maxWidth: 'none' }}>I studied existing sleep services for their strengths and weaknesses. That revealed gaps and design spaces to work in.</p>
            <Ph label="Competitive analysis" src={competitiveImg} />
            <h3>2. Survey: 73 people shaped the scope</h3>
            <p className="cp-l" style={{ maxWidth: 'none' }}>To understand needs and perspectives, I ran a Google survey with participants aged 20–40. 73 responded. The data narrowed the project's scope and produced the personas, journey map, and empathy map.</p>
            <Trio items={[['Students', 'Ages 20–26.'], ['Working professionals', 'Ages 27–40.']]} />
            <Grid min={240} items={[['Students', studentsImg], ['Working professionals', professionalsImg]]} maxWidth={300} />
            <h3>3. Personas: two archetypes to design for</h3>
            <p className="cp-l">Personas capture the goals and characteristics of each target group, which keeps decisions focused on real needs and preferences.</p>
            <Grid min={240} items={[['Persona: Tara, 22', personaTaraImg], ['Persona: Tanu, 38', personaTanuImg]]} />
            <h3>4. Journey map: where the experience breaks down</h3>
            <p className="cp-l">The map follows a user's experiences over time: stages, touchpoints, emotions, and actions. It shows pain points and the touchpoints worth improving.</p>
            <details className="cp-more">
              <summary>Read the full details</summary>
              <p>A journey map builds empathy, supports collaboration, and keeps iteration anchored to user satisfaction and loyalty.</p>
            </details>
            <Ph label="User journey map" src={journeyImg} />
            <h3>5. Empathy map: what users think, feel, and do</h3>
            <p className="cp-l">The empathy map captures beliefs, feelings, actions, and pain points in one view, for a deeper understanding of the user's perspective.</p>
            <Ph label="User empathy map" src={empathyImg} maxWidth={620} />
          </section>
          <section className="cp-sec" id="design">
            <p className="cp-eb">Final design</p>
            <h2>Form follows function: every decision came from the research</h2>
            <h3>1. Site map</h3>
            <p className="cp-l">The site map lays out the information architecture and how screens connect, so the flow stays logical and gaps or redundancies show up early.</p>
            <Ph label="Site map" src={sitemapImg} maxWidth={520} />
            <h3>2. Low-fidelity wireframes</h3>
            <p className="cp-l">Once the site map was final, I sketched the screens as low-fidelity wireframes.</p>
            <Grid min={140} items={[['Sleep rating', lofi1Img], ['Home', lofi2Img], ['Listen', lofi3Img], ['Unwind', lofi4Img], ['Connecting', lofi5Img], ['Chat', lofi6Img], ['Create routine', lofi7Img]]} />
            <h3>3. Five key features</h3>
            <div className="cp-g" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))' }}>
              {features.map(([h, p], i) => (
                <div key={h}>
                  <Ph label={featureShots[i][0]} src={featureShots[i][1]} />
                  <div className="cp-mi" style={{ marginTop: 12 }}><h4>{h}</h4><p>{p}</p></div>
                </div>
              ))}
            </div>
            <h3>4. High-fidelity wireframes</h3>
            <Ph label="High-fidelity wireframes" src={hifiImg} maxWidth={560} />
            <h3>5. UI design</h3>
            <Ph label="UI design" src={uiImg} maxWidth={620} />
          </section>
          <section className="cp-sec" id="reflection">
            <p className="cp-eb">Reflection</p>
            <h2>What I'd do differently</h2>
            <p className="cp-l">This was my first UX project, and looking back, several things could improve.</p>
            <Trio items={[
              ['Iterate more', 'A more iterative process would have kept the project from feeling restrictive.'],
              ['Go deeper on research', "I'd expand beyond a survey, with methods that capture each user's real sleep schedule."],
              ['Rethink the device', "A phone means blue light before bed. I'd explore a more non-intrusive device."],
            ]} />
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
