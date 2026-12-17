import portrait from '../assets/images/portrait.webp'
import sticker from '../assets/images/gumball.png'
import Button from './Button'
import './Hero.css'
export default function Hero() {
  return (
    <section className="hero">
      <div className="about" id="about">
        <div className="badge-wrap">
        <div className="badge" tabIndex={0} aria-label="Designer ID card for Manvita Boyini. Hover to flip.">
         <div className="badge-inner">
          <div className="badge-face badge-front">
          <div className="badge-clip" aria-hidden="true">
            <span className="hole" />
            <span className="slot" />
            <span className="hole" />
          </div>
          <div className="badge-card">
            <div className="badge-top">
              <div className="badge-title">THE<br />DESIGNER</div>
              <div className="badge-drop">DROP : 26</div>
            </div>
            <div className="badge-sub">PRESIDENT OF COOL DESIGNERS CLUB</div>
            <img className="portrait" alt="Portrait of Manvita Boyini" src={portrait} width={560} height={560} />
            <dl className="badge-fields">
              <div><dt>Name</dt><dd>Manvita Boyini</dd></div>
              <div><dt>Occupation</dt><dd>Product Designer</dd></div>
              <div><dt>Base</dt><dd>Houston, TX</dd></div>
            </dl>
            <div className="badge-foot">
              <span>THE HOLDER OF THIS CARD DESIGNS ACCESSIBLE, SAFE &amp; TRUSTWORTHY EXPERIENCES.</span>
              <strong>UX-26</strong>
            </div>
          </div>
          </div>
          <div className="badge-face badge-back">
            <div className="badge-clip" aria-hidden="true">
              <span className="hole" />
              <span className="slot" />
              <span className="hole" />
            </div>
            <div className="badge-card badge-back-card">
              <div className="badge-title back-title">ABOUT</div>
              <div className="badge-sub">PRESIDENT OF COOL DESIGNERS CLUB</div>
              <p>
                I’m a product designer based in Houston who enjoys turning complex user problems into logical,
                inclusive solutions. My process involves breaking down issues into actionable tasks, so every decision
                ties back to a clear user need and a measurable result.
              </p>
              <img className="sticker" src={sticker} alt="" width={498} height={391} />
              <div className="barcode" aria-hidden="true" />
            </div>
          </div>
         </div>
        </div>
        <div className="hover-hint" aria-hidden="true">
          <svg viewBox="0 0 130 100" width="130" height="100" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M118 88 C88 96 58 80 74 58 C88 40 108 58 88 70 C62 84 44 46 22 22" />
            <path d="M22 22 L40 25 M22 22 L26 40" />
          </svg>
          <span>hover over this</span>
        </div>
        </div>
        <div>
          <div className="label">Safety in AI · Generative AI · Accessibility · EdTech · Gamification · Onboarding</div>
          <h1>Manvita Boyini is a Product Designer creating accessible, safe and trustworthy AI and EdTech experiences</h1>
          <div className="cta">
            <Button href="#projects">View projects</Button>
          </div>
        </div>
      </div>
    </section>
  )
}
