const roles = [
  {
    organization: 'National Food Authority — Region XI',
    role: 'Government Internship Program (GIP) Participant',
    program: 'DOLE GIP placement',
    period: 'Current role',
    current: true,
    location: 'Region XI office',
    responsibilities: [
      'Assist with office documents and administrative tasks.',
      'Work on developing an Employee Leave System to support employee leave management.',
    ],
    skills: ['System development', 'Documentation', 'Administrative support'],
  },
  {
    organization: 'Bureau of the Treasury — Region XI',
    role: 'Intern',
    period: 'July – August 2025',
    location: 'Davao',
    responsibilities: [
      'Contributed to an Employee Management System, focusing on database work and frontend development.',
      'Assisted staff with document preparation and Excel tasks to support day-to-day office work.',
    ],
    skills: ['Databases', 'Frontend development', 'Excel', 'Documentation'],
  },
]
export default function Experience() {
  return <section className="section container experience-section" id="experience" aria-labelledby="experience-title">
    <div className="section-heading"><p className="eyebrow">EXPERIENCE</p><h2>Technical skills.<br /><span className="gradient-text">Practical contributions.</span></h2><p className="section-description">Experience supporting government offices through system development, database work, and administrative assistance.</p></div>
    <div className="experience-list">{roles.map((entry) => <article className="experience-entry" key={entry.organization}><div className="experience-meta">{entry.current && <span className="experience-current">CURRENT</span>}<span>{entry.period}</span><span>{entry.location}</span></div><div className="experience-content"><h3>{entry.organization}</h3><p className="experience-role">{entry.role}{entry.program && <> · {entry.program}</>}</p><ul>{entry.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul><div className="project-tools">{entry.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></div></article>)}</div>
  </section>
}
