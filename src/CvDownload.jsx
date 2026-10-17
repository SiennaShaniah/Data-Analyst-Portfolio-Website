// Add your PDF as src/assets/Shienna-Laredo-CV.pdf to enable both download links.
const cvFiles = import.meta.glob('./assets/Shienna-Laredo-CV.pdf', { eager: true, query: '?url', import: 'default' })
const cvUrl = cvFiles['./assets/Shienna-Laredo-CV.pdf']
export default function CvDownload() {
  return <div className="cv-download">{cvUrl ? <a className="button button-secondary" href={cvUrl} download="Shienna-Laredo-CV.pdf">Download my CV <span aria-hidden="true">↓</span></a> : <><button className="button button-secondary cv-pending" type="button" disabled>Download my CV <span aria-hidden="true">↓</span></button><span className="cv-status">CV coming soon</span></>}</div>
}
