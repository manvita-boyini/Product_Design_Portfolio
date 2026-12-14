import type { MouseEvent, ReactNode } from 'react'
import scribblePet from '../assets/images/scribble2.mp4'
import designFrame1 from '../assets/images/scribble/design-frame-1.avif'
import designFrame2 from '../assets/images/scribble/design-frame-2.avif'
import astro from '../assets/images/scribble/astro.avif'
import contextualInquiry from '../assets/images/scribble/contextual-inquiry-2.jpg'
import findScribby from '../assets/images/scribble/find-scribby.gif'
import gameFlow1 from '../assets/images/scribble/game-flow-1.avif'
import gameFlow2 from '../assets/images/scribble/game-flow-2.avif'
import game1 from '../assets/images/scribble/game-1.gif'
import game2 from '../assets/images/scribble/game-2.gif'
import game3 from '../assets/images/scribble/game-3.gif'
import wacomPen from '../assets/images/scribble/wacom-pen.avif'
import wacomTablet from '../assets/images/scribble/wacom-tablet.avif'
import scribbyDry from '../assets/images/scribble/scribby-dry.gif'
import scribbyJump from '../assets/images/scribble/scribby-jump.gif'
import './ClearPathPage.css'
// Reuses the cp- styles from ClearPathPage.css so all case studies share one layout.
type Item = [string, string]
const PROTOTYPE_URL =
  'https://www.figma.com/proto/lOdl3CPZshcwHcEKzYKPBH/Capstone?node-id=555-854&t=zr7De6tjE55KyiCL-1&scaling=scale-down&content-scaling=fixed&page-id=501%3A7&starting-point-node-id=555%3A854&show-proto-sidebar=1'
const toc = [
  ['overview', 'Overview'], ['frame', 'Design frame'], ['research', 'Research'],
  ['games', 'Three games'], ['story', 'Scribby story'], ['testing', 'User testing'], ['reflection', 'Reflection'],
]
/** trim: percent of the image width that is empty canvas on its left, pulled outside the column so artwork aligns with the text. */
const Ph = ({ label, src, maxWidth, trim }: { label: string; src: string; maxWidth?: number | string; trim?: number }) => (
  <img className="cp-img" src={src} alt={label} loading="lazy" style={{ ...(maxWidth ? { maxWidth } : {}), ...(trim ? { marginLeft: `-${trim}%` } : {}) }} />
)
const Trio = ({ items }: { items: Item[] }) => (
  <div className="cp-trio">
    {items.map(([h, p]) => (
      <div className="cp-mi" key={h}><h4>{h}</h4><p>{p}</p></div>
    ))}
  </div>
)
const Fig = ({ label, src, title, text, maxWidth }: { label: string; src: string; title: string; text: string; maxWidth?: number }) => (
  <div className="cp-fl">
    <Ph label={label} src={src} maxWidth={maxWidth} />
    <h4>{title}</h4>
    <p>{text}</p>
  </div>
)
const More = ({ children }: { children: ReactNode }) => (
  <p className="cp-l">{children}</p>
)
export default function ScribblePetPage() {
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
        <span><a href="#projects" onClick={toHome}>Projects</a> / <b>Scribble Pet</b></span>
        <span>Manvita Boyini</span>
      </div>
      <header className="cp-hero">
        <span className="cp-chip">Capstone · Game design · UX research</span>
        <h1>Scribby: Learning to Draw Through Play</h1>
        <div className="cp-meta">
          <div><span>Project</span>Individual capstone</div>
          <div><span>Timeline</span>8 months</div>
          <div><span>Scope</span>Research, game design,<br />prototyping</div>
          <div><span>My role</span>UX designer,<br />UX researcher</div>
        </div>
        <video className="cp-video" src={scribblePet} aria-label="Scribby game demo" autoPlay muted loop playsInline preload="metadata" style={{ marginTop: 36 }} />
      </header>
      <div className="cp-lay">
        <nav className="cp-toc" aria-label="On this page">
          {toc.map(([id, label]) => <a key={id} href={`#${id}`} onClick={jump(id)}>{label}</a>)}
        </nav>
        <main className="cp-main">
          <section className="cp-sec" id="overview" style={{ paddingTop: 8 }}>
            <p className="cp-eb">Overview</p>
            <h2>How might we help beginners stick with their first drawing tablet?</h2>
            <p className="cp-l">Non-screen tablets from brands like Wacom and Huion are affordable and durable, making them a popular starting point for beginners. However, the hand-eye coordination required can make learning frustrating. Instead of focusing on drawing, beginners struggle to get comfortable with the tablet itself, often leading them to give up.</p>
            <div className="cp-call">The goal: make the transition from traditional to digital drawing easier and more enjoyable, so beginners stay motivated to keep creating.</div>
            <Trio items={[
              ['Understand', 'Conducted contextual inquiry with 4 users across a tablet, an iPad, and paper.'],
              ['Learn from games', "Studied how Astro's Playroom and research on edugames teach through play."],
              ['Design', 'A hands-on tech demo featuring three games and a story-based experience with Scribby, designed to help beginners build drawing muscle memory.'],
            ]} />
            <p style={{ margin: '8px 0 0' }}>
              <a className="cp-btn" href={PROTOTYPE_URL} target="_blank" rel="noopener noreferrer">Try the prototype →</a>
            </p>
          </section>

          <section className="cp-sec" id="frame">
            <p className="cp-eb">Design frame</p>
            <h2>Framing the design space kept me focused on the why.</h2>
            <Trio items={[
              ['Scope', 'First-time users of non-screen tablets: hobby artists who want a cost-effective start.'],
              ['Limits', 'Focused on the Wacom tablet. Enhance the experience without changing the tablet itself.'],
              ['Why it matters', 'A steep learning curve hurts satisfaction and long-term engagement.'],
            ]} />
            <div className="cp-call">How might we improve engagement by reducing the learning curve of a non-screen tablet for a first-time user?</div>
            <h3>My first frame was wrong, and feedback showed it.</h3>
            <div className="cp-g" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
              <Fig label="Design frame 1" src={designFrame1} maxWidth={260} title="Frame 1: a resource bank" text="A tutorial-gathering tool for overwhelmed beginners. However, feedback from Prof. Colin highlighted that it missed the core user pain points and shifted the project away from its original goal." />
              <Fig label="Design frame 2" src={designFrame2} maxWidth={260} title="Frame 2: the tablet itself" text="Beginners don't necessarily lack drawing skills; they struggle to understand how the tablet works and stay motivated through the repetition needed to build muscle memory." />
            </div>
          </section>

          <section className="cp-sec" id="research">
            <p className="cp-eb">Research</p>
            <h2>Watching people draw using the tablet revealed where the gaps are</h2>
            <h3>Primary research: contextual inquiry</h3>
            <p className="cp-l">I observed four users (one professional, two amateurs, and one beginner) drawing while thinking aloud. I also asked about their experience, skill level, and tools.</p>
            <p className="cp-l">After the first sessions, I adjusted my approach. Since most participants who started with Wacom had moved to iPads, I asked each person to draw on a tablet, an iPad, and paper. This allowed them to compare the experience across all three.</p>
            <Ph label="Contextual inquiry photos" src={contextualInquiry} />
            <p className="cp-cap">Contextual inquiry sessions</p>
            <h3>What I found</h3>
            <Trio items={[
              ['Pressure is hard', "Users needed several tries to get used to the pen's pressure sensitivity."],
              ['Even experts struggled', 'Long-time Photoshop users were frustrated by a non-screen tablet.'],
              ['Hand-eye coordination', 'Looking at one surface while drawing on another was vexing for beginners.'],
              ['Features go unused', "Beginners and professionals both used only part of the software's capabilities."],
              ['Slow to learn', 'About a month for the basics, close to a year to master.'],
            ]} />
            <div className="cp-call">The real barrier is motivation. Most users lost interest after a week without improvement and abandoned the skill.</div>
            <h3>Secondary research: how the tablet works</h3>
            <p className="cp-l">I tested the experience using my own Wacom tablet, documented the challenges I encountered, and reviewed user manuals and the r/wacom community to better understand the technology and common user frustrations.</p>
            <More>Here’s what I learned: Screen mapping lets users draw with precise, absolute positioning, similar to pen and paper, while keeping their eyes on the screen. Pressure sensitivity controls line thickness, opacity, and texture based on how hard users press. Customizable pen buttons provide quick access to actions like undo, while the lightweight, battery-free design helps reduce hand fatigue.</More>
            <Trio items={[
              ['Screen mapping', 'Aligns the tablet surface with the display, so a point on the tablet matches a point on screen.'],
              ['The pen', 'An electromagnetic grid powers a battery-free pen that reports position, pressure, and tilt in real time.'],
            ]} />
            {/* Same two equal columns as the text above, so each image lines up with its text (trim is a percent of the column). Measured tablet bodies: 506/542px vs 415/582px wide, so the tablet image is 1/1.31 = 76.3% of its column to make both bodies render the same size. */}
            <div className="cp-g" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', alignItems: 'end' }}>
              <Ph label="How a Wacom tablet works" src={wacomTablet} maxWidth="76.3%" trim={2.8} />
              <Ph label="How a Wacom pen works" src={wacomPen} trim={2.7} />
            </div>
            <h3>Inspiration for learning through play</h3>
            <p className="cp-l">The PlayStation 5 comes with Astro’s Playroom, a free game that teaches players how to use the controller through play. Inspired by this, I explored a similar idea for drawing tablets: a game that helps beginners learn the tablet's features and build muscle memory, rather than teaching them how to draw.</p>
            <Ph label="Astro's Playroom" src={astro} />
            <Trio items={[
              ['Viola et al., 2021', 'Edugames boost motivation and cognitive skills like memory and problem-solving.'],
              ['Brett et al., 2022', 'An RPG-style game taught adult beginners musical notation through rote learning.'],
              ['Fowler, 2013', "A method that uses eye tracking to measure learning and fun in children's games."],
            ]} />
            <p className="cp-l" style={{ maxWidth: 'none' }}>Together, these suggested that interactive games can make repetitive practice enjoyable and less intimidating, which helps new users keep exploring instead of quitting.</p>
          </section>

          <section className="cp-sec" id="games">
            <p className="cp-eb">Design</p>
            <h2>Three games, each focused on a core tablet skill</h2>
            <p className="cp-l">The games build on familiar mechanics, letting users focus on the screen instead of looking down at the tablet. With repeated play, they develop muscle memory and become more comfortable with the hand-eye coordination digital drawing requires.</p>
            <div className="cp-g" style={{ gridTemplateColumns: '1fr' }}>
              <Fig label="GIF: game idea 1" src={game1} title="1 · Know the boundaries" text="This Whac-A-Mole-inspired game helps users understand the tablet's active drawing area. By tapping targets scattered across the screen, they learn its physical boundaries and build spatial awareness through repetition." />
              <Fig label="GIF: game idea 2" src={game2} title="2 · Explore pressure" text="This game teaches users how pen pressure affects digital input. By pressing harder or softer to guide a blob toward its target, users see how pressure changes movement and the strokes it leaves behind." />
              <Fig label="GIF: game idea 3" src={game3} title="3 · Combine both" text="Inspired by Flappy Bird, this game combines the skills learned in the previous two games. Users control a flying blob by adjusting pen pressure to change its height and moving the pen across the tablet to avoid obstacles. It reinforces pressure control and spatial awareness through play." />
            </div>
            <h3>Feedback changed the game flow.</h3>
            <div className="cp-g" style={{ gridTemplateColumns: '1fr' }}>
              <Fig label="Game flow 1" src={gameFlow1} title="Flow 1: levels with gates" text="The game detects the tablet, uses a warm-up drawing to set the difficulty, and guides users through a series of levels. It ends with a final drawing and progress review. However, feedback highlighted that requiring users to master each skill before moving forward could hurt motivation." />
              <Fig label="Game flow 2" src={gameFlow2} title="Flow 2: continuous play" text="I removed the level-based progression and introduced a story that guides users through the experience. They can retry activities as many times as they like without being blocked, and a final assessment recommends which games to revisit for more practice." />
            </div>
          </section>

          <section className="cp-sec" id="story">
            <p className="cp-eb">The story</p>
            <h2>Scribby, an icon that ties the skills together</h2>
            <p className="cp-l" style={{ maxWidth: 'none' }}>The player takes on the role of an artist working on a project. They begin by tracing images, allowing the game to assess their skill level. When they hear a noise and investigate, they discover Scribby, a playful pet. Their goal is to catch him, give him a bath, and dry him off.</p>
            <div className="cp-g" style={{ gridTemplateColumns: '1fr' }}>
              <Fig label="Find Scribby" src={findScribby} title="Find Scribby" text="This game is designed to find Scribby as he hides at different spots in the scene. As the Wacom tablet surface maps the drawing screen. This game will help the player become accustomed to the dimensions of the drawing tablet and the working space by helping them memorise how far their hand can move while drawing." />
              <Fig label="Scribby Jump" src={scribbyJump} title="Scribby Jump" text="In this game, Scribby tries to run away from the showerhead by jumping from platform to platform. The player controls Scribby’s jumping distance by applying different pressure. When the user applies little pressure Scibby can’t reach the finish point and the user loses. When the user applies more pressure Scribby can reach the finish point and the user scores. This is designed to help users grasp the pressure sensitivity of the digital pen which is a crucial skill to learn to control brush strokes." />
              <Fig label="Scribby Dry" src={scribbyDry} title="Scribby Dry" text="Once the user has mastered understanding the Pressure Sensitivity of the Digital Pen and the Physical Extent of the Drawing Tablet, the final game combines this knowledge and puts the user’s skills to the test. The goal is to apply the right amount of pressure to control the hairdryer. If they press too hard Scribby gets scared and runs away causing the player to chase Scribby down." />
            </div>
            <p style={{ margin: '8px 0 0' }}>
              <a className="cp-btn" href={PROTOTYPE_URL} target="_blank" rel="noopener noreferrer">Try the prototype →</a>
            </p>
          </section>

          <section className="cp-sec" id="testing">
            <p className="cp-eb">User testing</p>
            <h2>Feedback from the users</h2>
            <Trio items={[
              ['1 · Study it over time', 'A long-term observational study might help better analyze the impact of this game.'],
              ['2 · More drawing games', 'Adding more drawing-based games would help users move on to the next stage of mastering the tablet.'],
              ['3 · More detailed analytics', "The user analytics could be more detailed. Users would like to see where exactly they're going wrong and how to improve it."],
            ]} />
          </section>

          <section className="cp-sec" id="reflection">
            <p className="cp-eb">Reflection</p>
            <h2>What I learned</h2>
            <Trio items={[
              ['Being OK with not knowing', "I knew why I wanted to do this project but was always unsure how. Not knowing the end result scared me, and it made my idea hard to explain during the early gallery walks. This project taught me to be okay with that."],
              ['Pushing past a wall', "At the end of third semester I thought I had an answer, only to find it was wrong and I had strayed too far. I avoided thinking about the project for a while, then kept pushing after hitting that wall."],
              ['Ideas come from anywhere', "I had considered gamification but wasn't a fan of it. Over winter break, I watched my sister teach my 8-year-old cousin math through a game, and it worked on someone who would do anything to avoid homework. That made me want to read more about gamified learning."],
            ]} />
            <p className="cp-l" style={{ maxWidth: 'none' }}>There is always another opportunity that may feel crazy at first and turn out to be the best one. I'm taking this mindset into my job search. Not knowing is tough and uneasy, but I'm sure an exciting opportunity is waiting for me.</p>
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
