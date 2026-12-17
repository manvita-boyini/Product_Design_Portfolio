import { play } from '../data/play'
import './Play.css'
export default function Play() {
  return (
    <section className="play" id="play">
      <div className="label">03 — Play</div>
      <h2>Photography</h2>
      <p className="intro">{play.intro}</p>
      <div className="gallery">
        {play.photos.length === 0
          ? Array.from({ length: 6 }, (_, i) => <div className="photo placeholder" key={i} aria-hidden="true" />)
          : play.photos.map((p) => (
              <img
                className="photo"
                key={p.file}
                src={`${import.meta.env.BASE_URL}photography/${p.file}`}
                alt={p.alt}
                decoding="async"
              />
            ))}
      </div>
    </section>
  )
}
