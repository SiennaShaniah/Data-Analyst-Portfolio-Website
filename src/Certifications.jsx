import { useEffect, useRef, useState } from 'react'
const assets = import.meta.glob('./assets/certificates/*.png', { eager: true, query: '?url', import: 'default' })
const certificates = [
  { id: 'data-analytics-essentials', title: 'Data Analytics Essentials', issuer: 'Cisco Networking Academy · DICT–ITU DTC Initiative', date: 'June 30, 2025', type: 'Course completion', skills: 'Data analytics', crop: [720, 1600, 0, 598, 720, 482] },
  { id: 'databases', title: 'IT Specialist — Databases', issuer: 'Certiport · Pearson VUE', date: 'July 17, 2025', type: 'Certification', skills: 'Databases', crop: [688, 561, 0, 0, 688, 561] },
  { id: 'java', title: 'IT Specialist — Java', issuer: 'Certiport · Pearson VUE', date: 'March 1, 2023', type: 'Certification', skills: 'Java · Programming', crop: [682, 568, 0, 0, 682, 568] },
  { id: 'power-bi', title: 'Career Boost with Power BI', issuer: 'Exodus Experts', date: 'April 30, 2025', type: 'Training completion', skills: 'Power BI · 4 hours', crop: [786, 598, 39, 22, 709, 499] },
  { id: 'data-analytics-fundamentals', title: 'Data Analytics Fundamentals', issuer: 'DataSense Analytics', date: 'August 6, 2023', type: 'Course completion', skills: 'Data analytics · 6 hours', crop: [753, 592, 25, 31, 707, 501] },
  { id: 'intro-excel', title: 'Introduction to Excel', issuer: 'DataCamp', date: 'December 18, 2024', type: 'Statement of accomplishment', skills: 'Excel · 4 hours', crop: [720, 1600, 0, 632, 720, 415] },
  { id: 'data-preparation-excel', title: 'Data Preparation in Excel', issuer: 'DataCamp', date: 'May 21, 2025', type: 'Statement of accomplishment', skills: 'Excel · Data preparation · 3 hours', crop: [720, 1600, 0, 633, 720, 413] },
  { id: 'data-visualization-excel', title: 'Data Visualization in Excel', issuer: 'DataCamp', date: 'June 6, 2025', type: 'Statement of accomplishment', skills: 'Excel · Visualization · 3 hours', crop: [720, 1600, 0, 632, 720, 415] },
  { id: 'data-analyst-compass', title: 'Data Analyst Compass', issuer: 'DataSense Analytics', date: 'June 22, 2025', type: 'Participation', skills: 'Data analyst career roadmap · 4 hours', crop: [720, 1600, 0, 585, 720, 508] },
]
function CertificateImage({ certificate, eager = false }) {
  const [width, , x, y, cropWidth, cropHeight] = certificate.crop
  return <div className="certificate-image" style={{ aspectRatio: `${cropWidth} / ${cropHeight}` }}><img src={assets[`./assets/certificates/${certificate.id}.png`]} alt={`${certificate.title}, awarded to Shienna Laredo by ${certificate.issuer}`} loading={eager ? 'eager' : 'lazy'} style={{ width: `${width / cropWidth * 100}%`, left: `${-x / cropWidth * 100}%`, top: `${-y / cropHeight * 100}%` }} /></div>
}
export default function Certifications() {
  const [selected, setSelected] = useState(null)
  const [expanded, setExpanded] = useState(false)
  const dialog = useRef(null)
  useEffect(() => {
    if (!selected) return
    dialog.current.showModal()
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = previous }
  }, [selected])
  const featured = certificates[0]
  return <section className="section container certifications-section" id="certifications" aria-labelledby="certifications-title">
    <div className="projects-heading"><div className="section-heading"><p className="eyebrow">CERTIFICATIONS & LEARNING</p><h2>Curiosity, backed by <span className="gradient-text">commitment.</span></h2><p className="section-description">Credentials and learning milestones in analytics, business intelligence, and programming.</p></div><span className="project-count">09 CREDENTIALS</span></div>
    <article className="certificate-featured">
      <button className="certificate-preview" type="button" onClick={() => setSelected(featured)} aria-label={`View ${featured.title} certificate`}><CertificateImage certificate={featured} /></button>
      <div className="certificate-featured-copy"><span className="certificate-kicker">FEATURED LEARNING MILESTONE</span><h3>{featured.title}</h3><p>{featured.issuer}</p><span className="certificate-date">{featured.date}</span><p className="certificate-feature-description">Building a foundation for turning data into meaningful insights through the Cisco Networking Academy program.</p><button className="text-link" type="button" onClick={() => setSelected(featured)}>View certificate <span aria-hidden="true">↗</span></button></div>
    </article>
    <div className="credential-list" id="credential-list">{certificates.slice(1, expanded ? undefined : 5).map((certificate) => <button className="credential-row" type="button" key={certificate.id} onClick={() => setSelected(certificate)} aria-label={`View ${certificate.title} certificate`}><div className="credential-thumbnail"><CertificateImage certificate={certificate} /></div><div className="credential-copy"><span className="certificate-kicker">{certificate.type}</span><h3>{certificate.title}</h3><p>{certificate.issuer}</p><span className="certificate-date">{certificate.date}</span><small>{certificate.skills}</small></div><span className="credential-arrow" aria-hidden="true">↗</span></button>)}</div>
    <button className="button button-secondary credentials-expand" type="button" aria-expanded={expanded} aria-controls="credential-list" onClick={() => setExpanded(!expanded)}>{expanded ? 'Show fewer certificates' : 'View all 9 credentials'} <span aria-hidden="true">{expanded ? '−' : '+'}</span></button>
    {selected && <dialog className="certificate-dialog" ref={dialog} aria-labelledby="certificate-dialog-title" onClose={() => setSelected(null)} onClick={(event) => { if (event.target === event.currentTarget) dialog.current.close() }}><div className="certificate-dialog-header"><div><h2 id="certificate-dialog-title">{selected.title}</h2><p>{selected.issuer} · {selected.date}</p></div><button className="certificate-close" type="button" aria-label="Close certificate viewer" autoFocus onClick={() => dialog.current.close()}>×</button></div><CertificateImage key={selected.id} certificate={selected} eager /><a className="text-link" href={assets[`./assets/certificates/${selected.id}.png`]} target="_blank" rel="noreferrer">Open original image <span aria-hidden="true">↗</span></a></dialog>}
  </section>
}
