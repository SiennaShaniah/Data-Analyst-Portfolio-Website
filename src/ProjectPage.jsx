import { useEffect, useState } from 'react'
import { projects } from './projects'

export function ProjectImage({ src, alt, eager = false }) {
  const [failed, setFailed] = useState(false)
  return failed ? <div className="project-image-unavailable"><span aria-hidden="true">▥</span><p>Dashboard preview unavailable</p><small>Explore the case study and project resources below.</small></div> : <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} onError={() => setFailed(true)} />
}

export default function ProjectPage({ slug }) {
  const project = projects.find((item) => item.slug === slug)
  useEffect(() => {
    const previousTitle = document.title
    document.title = project ? `${project.title} | Shienna Laredo` : 'Project not found | Shienna Laredo'
    window.scrollTo(0, 0)
    return () => { document.title = previousTitle }
  }, [project])
  if (!project) return <main className="portfolio case-page"><div className="container"><a className="case-back" href="#projects">← All projects</a><h1>Project not found</h1><p>Explore the portfolio to find a dashboard.</p></div></main>
  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  return (
    <div className="portfolio case-page">
      <header className="site-header"><div className="container nav"><a className="brand" href="#home">Shienna Laredo</a><a className="case-back" href="#projects">← All projects</a></div></header>
      <main className="container">
        <section className="case-hero" aria-labelledby="case-title">
          <p className="eyebrow">CASE STUDY {project.number} / {project.category}</p>
          <h1 id="case-title">{project.title}</h1>
          <p className="case-summary">{project.description}</p>
          <div className="project-tools">{project.tools.map((tool) => <span key={tool}>{tool}</span>)}</div>
          {(project.file || project.demo) && <div className="case-actions">
            {project.file && <a className="button button-primary" href={project.file} target="_blank" rel="noreferrer">Get project file <span aria-hidden="true">↗</span></a>}
            {project.demo && <a className="button button-secondary" href={project.demo} target="_blank" rel="noreferrer">Watch demonstration <span aria-hidden="true">↗</span></a>}
          </div>}
        </section>
        {project.thesisTitle && <section className="case-thesis" aria-labelledby="thesis-title"><p className="eyebrow">UNDERGRADUATE RESEARCH / {project.date}</p><h2 id="thesis-title">{project.thesisTitle}</h2><p>{project.institution}</p><h3>Research team</h3><ul>{project.team.map((name) => <li key={name}>{name}</li>)}</ul></section>}
        <figure className="case-cover"><a href={project.image} target="_blank" rel="noreferrer" aria-label={`Open full-size ${project.title} screenshot`}><ProjectImage key={project.image} src={project.image} alt={`${project.title} — dashboard overview`} eager /></a><figcaption>Dashboard overview <span>Open image ↗</span></figcaption></figure>
        <section className="case-overview" aria-labelledby="overview-title">
          <div><p className="eyebrow">THE PROJECT</p><h2 id="overview-title">From raw data<br />to a clearer picture.</h2></div>
          <div><h3>Overview</h3><p>{project.overview}</p><h3>Objective</h3><p>{project.objective}</p><h3>Data source</h3><p>{project.source}</p></div>
        </section>
        <section className="case-process" aria-labelledby="process-title"><p className="eyebrow">{project.team ? "OUR RESEARCH APPROACH" : "HOW I BUILT IT"}</p><h2 id="process-title">The analytical process.</h2><div className="case-process-grid">{project.process.map(([title, body], index) => <article key={title}><span className="case-step">0{index + 1}</span><h3>{title}</h3><p>{body}</p></article>)}</div></section>
        <section className="case-findings" aria-labelledby="findings-title"><div><p className="eyebrow">WHAT THE DATA REVEALED</p><h2 id="findings-title">Key findings & outcomes.</h2></div><ul>{project.findings.map((finding) => <li key={finding}>{finding}</li>)}</ul></section>
        {project.gallery.length > 0 && <section className="case-gallery" aria-labelledby="gallery-title"><p className="eyebrow">A CLOSER LOOK</p><h2 id="gallery-title">Inside the project.</h2><div>{project.gallery.map((src, index) => <figure key={src}><a href={src} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} additional view ${index + 1}`}><ProjectImage src={src} alt={`${project.title} — additional project view ${index + 1}`} /></a><figcaption>Project view 0{index + 1} · Open image ↗</figcaption></figure>)}</div></section>}
        <a className="case-next" href={`#/projects/${next.slug}`}><span>EXPLORE NEXT PROJECT</span><strong>{next.title}</strong><b aria-hidden="true">↗</b></a>
      </main>
      <footer className="site-footer"><div className="container footer-inner"><p>Shienna Laredo · Data Analytics Portfolio</p><a className="case-back" href="#projects">← Back to all projects</a></div></footer>
    </div>
  )
}
