import { forwardRef } from 'react'
import { CvButton } from './CvModal.jsx'
import { profile, skills, chipGroups, education, services } from '../data.jsx'

const Chips = ({ items, tone = '' }) => (
  <div className="chips">
    {items.map((c) => <span className={`chip ${tone}`.trim()} key={c}>{c}</span>)}
  </div>
)

export const Sidebar = forwardRef(function Sidebar(_, ref) {
  return (
    <aside ref={ref}>
      <div className="card" id="contact">
        <h3>Contact</h3>
        <ul className="contact">
          <li><b>✉</b><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
          <li><b>☎</b><a href={profile.phoneHref}>{profile.phone}</a></li>
          <li><b>in</b><a href={profile.linkedin} target="_blank" rel="noopener">linkedin.com/in/imqamarali</a></li>
          <li><b>⌘</b><a href={profile.github} target="_blank" rel="noopener">github.com/imqamarali</a></li>
          <li><b>⌖</b>{profile.location}</li>
          <li><b>◫</b><CvButton className="linkish">View CV</CvButton></li>
        </ul>
      </div>

      <div className="card">
        <h3>Core skills</h3>
        {skills.map(([label, level, pct, green]) => (
          <div className="meter" key={label}>
            <div className="t">{label}<span>{level}</span></div>
            <div className="bar"><i className={green ? 'g' : undefined} style={{ width: `${pct}%` }} /></div>
          </div>
        ))}
      </div>

      {chipGroups.map((g) => (
        <div className="card" key={g.title}>
          <h3>{g.title}</h3>
          <Chips items={g.items} tone={g.tone} />
        </div>
      ))}

      <div className="card">
        <h3>Education</h3>
        <div className="edu"><b>{education.degree}</b><span>{education.school}</span><span>{education.meta}</span></div>
        <h3 style={{ marginTop: 12 }}>Certifications</h3>
        <ul className="list">
          {education.certs.map(([c, by]) => <li key={c}><span>{c}</span><span>{by}</span></li>)}
        </ul>
      </div>

      <div className="card">
        <h3>Services</h3>
        <Chips items={services} />
      </div>
    </aside>
  )
})

export { Chips }
