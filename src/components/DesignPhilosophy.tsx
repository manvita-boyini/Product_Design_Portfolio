import { philosophy } from '../data/philosophy'
import './DesignPhilosophy.css'

export default function DesignPhilosophy() {
  return (
    <section className="philo" id="philosophy">
      <div className="philo-grid">
        <div className="video">
          <iframe
            src={`https://www.youtube.com/embed/${philosophy.videoId}`}
            title={philosophy.videoTitle}
            loading="lazy"
            allowFullScreen
          />
        </div>
        <div className="philo-text">
          <div className="label">02 — Design Philosophy</div>
          <h2>How I think about design</h2>
          <p className="intro" data-parallax="0.03">{philosophy.intro}</p>
          <div className="points">
            {philosophy.points.map((pt, i) => (
              <div className="point" key={pt.title}>
                <div className="n">{String(i + 1).padStart(2, '0')}</div>
                <h3>{pt.title}</h3>
                <p>{pt.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
