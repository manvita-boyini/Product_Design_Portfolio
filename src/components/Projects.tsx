import { useRef, useState, type KeyboardEvent } from 'react'
import { categories, projects, type Category } from '../data/projects'
import ProjectCard from './ProjectCard'
import './Projects.css'

export default function Projects() {
  const [active, setActive] = useState<Category>('ai')
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({})

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const i = categories.findIndex((c) => c.id === active)
    let next = i
    if (e.key === 'ArrowRight') next = (i + 1) % categories.length
    else if (e.key === 'ArrowLeft') next = (i - 1 + categories.length) % categories.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = categories.length - 1
    else return
    e.preventDefault()
    setActive(categories[next].id)
    tabRefs.current[categories[next].id]?.focus()
  }

  const visible = projects.filter((p) => p.category === active)
  return (
    <section id="projects" className="projects">
      <div className="label">01 — Projects</div>
      <div className="tabs" role="tablist" aria-label="Project categories" onKeyDown={onKeyDown}>
        {categories.map((c) => (
          <button
            key={c.id}
            ref={(el) => { tabRefs.current[c.id] = el }}
            className={c.id === active ? 'tab on' : 'tab'}
            role="tab"
            id={`tab-${c.id}`}
            aria-selected={c.id === active}
            aria-controls="project-panel"
            tabIndex={c.id === active ? 0 : -1}
            onClick={() => setActive(c.id)}
          >
            {c.label}
          </button>
        ))}
      </div>
      <div id="project-panel" className="panel multi" role="tabpanel" aria-labelledby={`tab-${active}`}>
        {visible.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </section>
  )
}
