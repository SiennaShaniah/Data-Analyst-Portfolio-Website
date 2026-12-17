
import { useEffect, useState } from 'react'
import ProjectCarousel from './ProjectCarousel'
import Certifications from './Certifications'
import CvDownload from './CvDownload'
import Experience from './Experience'
import ProjectPage from './ProjectPage'
import './App.css'
import shiennaPhoto from './assets/shienna-professional.png'


const skills = [
  {
    icon: '▦',
    title: 'Spreadsheets',
    description: 'Organizing, cleaning, and analyzing data.',
    tools: 'Excel · Google Sheets',
  },
  {
    icon: '◫',
    title: 'Data Visualization',
    description: 'Turning complex information into clear visuals.',
    tools: 'Power BI · Charts',
  },
  {
    icon: '</>',
    title: 'Querying & Analysis',
    description: 'Exploring datasets and finding useful patterns.',
    tools: 'SQL · Python',
  },
  {
    icon: '✳',
    title: 'Problem Solving',
    description: 'Asking questions and communicating findings.',
    tools: 'Critical thinking · Reporting',
  },
  {
    icon: '◎',
    title: 'Machine Learning',
    description: 'Preparing data, training machine learning models, and evaluating their performance.',
    tools: 'Python · scikit-learn · pandas',
  },
  {
    icon: '{ }',
    title: 'Web & Software Development',
    description: 'Building websites and software applications with responsive interfaces and practical functionality.',
    tools: 'React.js · HTML · CSS · Java',
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [route, setRoute] = useState(() => window.location.hash)
  useEffect(() => {
    const updateRoute = () => {
      setRoute(window.location.hash)
      setMenuOpen(false)
      const id = window.location.hash.slice(1)
      if (!id.startsWith('/projects/')) requestAnimationFrame(() => document.getElementById(id || 'home')?.scrollIntoView())
    }
    window.addEventListener('hashchange', updateRoute)
    return () => window.removeEventListener('hashchange', updateRoute)
  }, [])

  function closeMenu() {
    setMenuOpen(false)
  }

  if (route.startsWith('#/projects/')) return <ProjectPage slug={route.slice(11)} />

  return (
    <div className="portfolio">
      <header className="site-header">
        <div className="container nav">
          <a className="brand" href="#home" onClick={closeMenu}>
            <span className="brand-name">Shienna Laredo</span>
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? '✕' : '☰'}
          </button>

          <nav className={`nav-links ${menuOpen ? 'nav-open' : ''}`}>
            <a href="#home" onClick={closeMenu}>Home</a>
            <a href="#about" onClick={closeMenu}>About Me</a>
            <a href="#skills" onClick={closeMenu}>Skills</a>
            <a href="#experience" onClick={closeMenu}>Experience</a>
            <a href="#projects" onClick={closeMenu}>Projects</a>
            <a href="#certifications" onClick={closeMenu}>Certifications</a>
            <a className="nav-cta" href="#contact" onClick={closeMenu}>
              Let's connect <span>↗</span>
            </a>
          </nav>
        </div>
      </header>

      <main>
        
<section className="hero container" id="home">
  {/* LEFT SIDE: INTRODUCTION */}
  <div className="hero-copy">
    <div className="availability">
      <span className="status-dot" />
      DATA ANALYST
    </div>

    <p className="eyebrow">
      HELLO, I'M SHIENNA LAREDO
    </p>

    <h1>
      Making sense
      <br />
      of <span className="gradient-text">data.</span>
    </h1>

    <p className="hero-description">
      I'm passionate about exploring data, uncovering patterns, and turning
      information into clear, useful insights. I'm pursuing a role as a data
      analyst where I can help a team make informed decisions and keep growing.
    </p>

    <div className="hero-actions">
      <a className="button button-primary" href="#projects">
        Explore my projects <span>↗</span>
      </a>

      <a className="button button-secondary" href="#about">
        Get to know me <span>↓</span>
      </a>
    </div>

    <CvDownload />

    <div className="hero-note">
      <span className="note-line" />
      Curious by nature. Driven by data.
    </div>
  </div>

  {/* RIGHT SIDE: PROFESSIONAL PORTRAIT */}
  <div className="hero-visual">
    <div className="portrait-stage">
      <div className="portrait-glow" />
      <div className="portrait-circle" />
      <div className="portrait-ring" />
      <div className="portrait-dots" />

      <img
        src={shiennaPhoto}
        alt="Shienna Laredo - Data Analyst"
        className="hero-portrait"
      />

      <div className="portrait-info portrait-info-top">
        <span className="info-icon">▥</span>
        <div>
          <strong>Data Analytics</strong>
          <small>Turning data into insights</small>
        </div>
      </div>

      <div className="portrait-info portrait-info-bottom">
        <span className="info-icon">↗</span>
        <div>
          <strong>Data-Driven</strong>
          <small>Explore · Analyze · Grow</small>
        </div>
      </div>

      <div className="portrait-name">
        <strong>Shienna Laredo</strong>
        <span>DATA ANALYST</span>
      </div>
    </div>
  </div>
</section>


        <section className="tool-strip">
          <div className="container tool-strip-inner">
            <span className="strip-label">TOOLS I USE</span>
            <span className="tool-name"><b className="excel-icon">X</b> Excel</span>
            <span className="tool-name"><b className="powerbi-icon">▥</b> Power BI</span>
            <span className="tool-name"><b className="sql-icon">◉</b> SQL</span>
            <span className="tool-name"><b className="python-icon">⌘</b> Python</span>
          </div>
        </section>

        <section className="section container about-editorial" id="about" aria-labelledby="about-title">
          <div className="about-label"><span>01 / ABOUT ME</span><span>THE PERSON BEHIND THE ANALYSIS</span></div>
          <div className="about-editorial-grid">
            <div className="about-profile">
              <div className="about-photo-frame">
                  <img src={shiennaPhoto} alt="Shienna Laredo" loading="lazy" />
                  <span className="about-photo-mark" aria-hidden="true">✳</span>
                  <div className="about-photo-caption"><strong>Shienna Laredo</strong><span>Curious by nature. Driven by data.</span></div>
                </div>
              <p className="about-profile-note"><span aria-hidden="true">↗</span> Always learning. Always asking why.</p>
            </div>
            <div className="about-narrative">
              <p className="eyebrow">A LITTLE CURIOSITY GOES A LONG WAY</p>
              <h2 id="about-title">Behind every dataset,<br />there’s a <span>story.</span></h2>
              <p className="about-lead">Hi, I’m Shienna, a data analyst who enjoys asking questions and discovering the stories behind the numbers. I’m excited to bring my curiosity, analytical skills, and passion for problem solving to a team where I can make a meaningful contribution.</p>
              <p className="about-body">My work spans Power BI and Excel dashboards, machine learning with Python, and web and software development. This portfolio brings together my projects, technical skills, and earned credentials so prospective employers can explore my work and the contribution I can make to their team.</p>
              <div className="about-education" aria-label="Education"><span className="education-symbol" aria-hidden="true">⌘</span><div><span className="education-label">EDUCATION</span><h3>Computer Science Graduate</h3><p>University of Mindanao</p></div></div>
              <a className="about-connect" href="#contact">Discuss an opportunity <span aria-hidden="true">↗</span></a>
              <div className="about-method">
                <p className="about-method-label">MY WAY OF THINKING <span aria-hidden="true">↓</span></p>
                <ol className="about-steps">
                  <li><span className="about-step-number">01</span><h3>Ask why.</h3><p>Understand the question before exploring the numbers.</p></li>
                  <li><span className="about-step-number">02</span><h3>Find clarity.</h3><p>Clean, explore, and connect the dots in the data.</p></li>
                  <li><span className="about-step-number">03</span><h3>Make it useful.</h3><p>Share the story with clear visuals and practical insights.</p></li>
                </ol>
              </div>
            </div>
          </div>
        </section>
        <section className="section skills-section" id="skills">
          <div className="container">
            <div className="section-heading centered">
              <p className="eyebrow">MY TOOLKIT</p>
              <h2>Skills I bring <span className="gradient-text">to the table.</span></h2>
              <p className="section-description">
                The tools and techniques I use for data analytics, machine learning, and software development.
              </p>
            </div>

            <div className="skills-grid">
              {skills.map((skill) => (
                <article className="skill-card" key={skill.title}>
                  <div className="skill-icon">{skill.icon}</div>
                  <h3>{skill.title}</h3>
                  <p>{skill.description}</p>
                  <span className="skill-tools">{skill.tools}</span>
                  <span className="skill-arrow">↗</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <Experience />

        <section className="section container" id="projects">
          <div className="projects-heading">
            <div className="section-heading">
              <p className="eyebrow">PORTFOLIO</p>
              <h2>Ideas into <span className="gradient-text">insights.</span></h2>
              <p className="section-description">
                Selected work in data analytics and machine learning, from business dashboards to our undergraduate thesis.
              </p>
            </div>
            <span className="project-count">06 PROJECTS</span>
          </div>

          <ProjectCarousel />
        </section>

        <Certifications />

        <section className="section journey-section">
          <div className="container journey-grid">
            <div>
              <p className="eyebrow">WHAT I BRING</p>
              <h2>
                Analytical thinking.
                <br />
                <span className="gradient-text">Practical technical skills.</span>
              </h2>
              <p className="journey-copy">I bring a Computer Science foundation and hands-on project experience in data preparation, dashboard reporting, and programming. My approach is to understand the problem, build a useful solution, and explain the results clearly.</p>
              <a className="button button-secondary" href="#projects">
                Explore my projects <span>↗</span>
              </a>
            </div>

            <div className="journey-card">
              <div className="journey-card-top">
                <span className="journey-star">✳</span>
                <span className="card-kicker">MY APPROACH TO WORK</span>
              </div>
              <h3>Think clearly.<br />Build with purpose.</h3>
              <div className="journey-points"><span>✓</span> Prepare and analyze data</div>
              <div className="journey-points"><span>✓</span> Build clear, useful dashboards</div>
              <div className="journey-points"><span>✓</span> Explain findings clearly</div>
              <div className="journey-decoration">DATA <span>→</span> INSIGHT</div>
            </div>
          </div>
        </section>

        <section className="section container contact-section" id="contact">
          <div className="contact-card">
            <div className="contact-orb orb-left" />
            <div className="contact-orb orb-right" />
            <p className="eyebrow">GET IN TOUCH</p>
            <h2>
              Let's connect about
              <br />
              <span className="gradient-text">new opportunities.</span>
            </h2>
            <p>
              Looking for someone with skills in analytics, machine learning, or software development?
              Explore my work and get in touch to discuss how I could contribute to your team.
            </p>
            <div className="contact-actions">
              <a className="button button-primary" href="mailto:laredoshiennab@gmail.com">Email me <span aria-hidden="true">↗</span></a>
              <a className="button button-secondary" href="https://www.linkedin.com/in/shienna-laredo-0324163b8/" target="_blank" rel="noreferrer">Connect on LinkedIn <span aria-hidden="true">↗</span></a>
            </div>
            <div className="contact-cv"><CvDownload /></div>
            <div className="contact-details">
              <a href="mailto:laredoshiennab@gmail.com"><span>Email</span><strong>laredoshiennab@gmail.com</strong></a>
              <a href="tel:+639626071601"><span>Phone</span><strong>0962 607 1601</strong></a>
              <a href="https://www.facebook.com/sienna.shaniah.laredo" target="_blank" rel="noreferrer"><span>Facebook</span><strong>Shienna B. Laredo <span aria-hidden="true">↗</span></strong></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <a className="brand" href="#home">
            
            <span className="brand-name">Shienna Laredo</span>
          </a>
          <p>Built with curiosity and a love for data.</p>
          <a className="back-top" href="#home">Back to top ↑</a>
        </div>
      </footer>

    </div>
  )
}

export default App




