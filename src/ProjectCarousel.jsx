import { useEffect, useRef, useState } from 'react'
import { projects } from './projects'
import { ProjectImage } from './ProjectPage'

export default function ProjectCarousel() {
  const track = useRef(null)
  const [position, setPosition] = useState({ first: 1, last: 3, atStart: true, atEnd: false })
  useEffect(() => {
    const element = track.current
    const update = () => {
      const slide = element.firstElementChild
      if (!slide) return
      const step = slide.getBoundingClientRect().width + parseFloat(getComputedStyle(element).columnGap)
      setPosition({ first: Math.round(element.scrollLeft / step) + 1, last: Math.min(projects.length, Math.round((element.scrollLeft + element.clientWidth + 20) / step)), atStart: element.scrollLeft < 2, atEnd: element.scrollLeft + element.clientWidth >= element.scrollWidth - 2 })
    }
    const observer = new ResizeObserver(update)
    observer.observe(element)
    element.addEventListener('scroll', update, { passive: true })
    update()
    return () => { observer.disconnect(); element.removeEventListener('scroll', update) }
  }, [])
  function move(direction) {
    const element = track.current
    const step = element.firstElementChild.getBoundingClientRect().width + parseFloat(getComputedStyle(element).columnGap)
    element.scrollBy({ left: direction * step, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }
  return <section className="project-carousel" aria-label="Project showcase" aria-roledescription="carousel">
    <div className="carousel-toolbar">
      <p>Explore the dashboards <span>Swipe or use the arrows</span></p>
      <div className="carousel-navigation">
        <span className="carousel-range">{position.first}–{position.last} / {projects.length}</span>
        <button type="button" aria-label="Previous project" aria-controls="project-carousel-track" disabled={position.atStart} onClick={() => move(-1)}>←</button>
        <button type="button" aria-label="Next project" aria-controls="project-carousel-track" disabled={position.atEnd} onClick={() => move(1)}>→</button>
      </div>
    </div>
    <div className="projects-grid portfolio-projects carousel-track" id="project-carousel-track" ref={track} tabIndex={0} aria-label="Scrollable projects" onKeyDown={(event) => {
      if (event.target !== event.currentTarget) return
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') { event.preventDefault(); move(event.key === 'ArrowRight' ? 1 : -1) }
    }}>
      {projects.map((project) => <article className="project-card" key={project.slug} aria-label={`${project.number} of ${projects.length}: ${project.title}`}>
        <a className="project-screenshot" href={`#/projects/${project.slug}`} aria-label={`Explore ${project.title}`}>
          <ProjectImage src={project.image} alt={`${project.title} preview`} />
          <span className="project-preview-label">{project.tools[0]} / {project.number}</span>
        </a>
        <div className="project-content">
          <p className="project-category">{project.category}</p>
          <h3><a href={`#/projects/${project.slug}`}>{project.title}</a></h3>
          <p className="project-description">{project.description}</p>
          <div className="project-tools">{project.tools.map((tool) => <span key={tool}>{tool}</span>)}</div>
          <a className="project-link" href={`#/projects/${project.slug}`}>Explore case study <span aria-hidden="true">↗</span></a>
        </div>
      </article>)}
    </div>
  </section>
}
