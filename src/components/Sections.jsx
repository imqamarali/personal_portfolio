import { experienceText } from '../experience.js'
import { SecureImg } from './SecureImg.jsx'
import { useState } from 'react'
import { profile, about, industries, achievements, currentJob, jobs, clients, erp, finance, projectFilters, projects, practices } from '../data.jsx'
import { Chips } from './Sidebar.jsx'

const Head = ({ icon, title, children }) => (
  <div className="h"><h2><i>{icon}</i>{title}</h2>{children}</div>
)

export function About() {
  return (
    <section className="card" id="about">
      <div className="about">
        <div>
          <Head icon="☺" title="About me" />
          {about.map((p, i) => <p key={i}>{p}</p>)}
          <div style={{ marginTop: 8 }}><Chips items={industries} tone="b" /></div>
        </div>
        <div>
          <Head icon="★" title="Key achievements" />
          <ul className="ach">{achievements.map((a, i) => <li key={i}>{a}</li>)}</ul>
        </div>
      </div>
    </section>
  )
}

export function Experience() {
  return (
    <section className="card" id="experience">
      <Head icon="⌂" title="Work experience">
        <div className="xp-chips">
          <span className="xp-chip total">{experienceText()} experience</span>
          <span className="xp-chip">Apr 2023 – Present</span>
        </div>
      </Head>
      <div className="job now">
        <a className="job-logo" href={currentJob.url} target="_blank" rel="noopener" aria-label="HBCS website">
          <SecureImg src={`/logos/${currentJob.logo}.webp`} alt="HBCS logo" />
        </a>
        <div className="job-body">
          <div className="top">
            <h3>{currentJob.title} <span className="badge">● Current</span></h3>
            <span className="when">{currentJob.when}</span>
          </div>
          <div className="co"><a href={currentJob.url} target="_blank" rel="noopener">{currentJob.company}</a></div>
          <ul>{currentJob.points.map((p) => <li key={p}>{p}</li>)}</ul>
        </div>
      </div>
      <div className="xp">
        {jobs.map((j) => (
          <div className="job" key={j.title}>
            <div className="job-head">
              <a className={`job-mark${j.logoWide ? ' wide' : ''}`} href={j.url} target="_blank" rel="noopener" aria-label={`${j.company} website`}>
                <SecureImg src={`/logos/${j.logo}.webp`} alt={`${j.company} logo`} />
              </a>
              <div className="job-id">
                <div className="top"><h3>{j.title}</h3><span className="when">{j.when}</span></div>
                <div className="co"><a href={j.url} target="_blank" rel="noopener">{j.company}</a></div>
              </div>
            </div>
            <ul>{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  )
}

function ClientCard({ c }) {
  const body = (
    <>
      <SecureImg lazy className="logo img" src={`/logos/${c.logo}.webp`} alt={`${c.name} logo`} />
      <span><b>{c.name}</b><span className="s">{c.sub}</span></span>
      <span className={`tags${c.tone === 'g' ? ' g' : ''}`}>{c.tags.map((t) => <i key={t}>{t}</i>)}</span>
    </>
  )
  return c.url
    ? <a className="cl" href={c.url} target="_blank" rel="noopener">{body}</a>
    : <span className="cl">{body}</span>
}

export function Clients() {
  return (
    <section className="card" id="clients">
      <Head icon="◎" title="Clients & organisations I've built software for">
        <div className="legend">
          <span><i style={{ background: 'var(--sky)', border: '1px solid var(--skyline)' }} />Real-estate ERP / CRM</span>
          <span><i style={{ background: 'var(--woodsoft)', border: '1px solid var(--woodline)' }} />Custom business software</span>
        </div>
      </Head>
      <div className="clients">
        {clients.map((c) => <ClientCard c={c} key={c.name} />)}
        <span className="cl" style={{ background: 'var(--soft)', borderStyle: 'dashed' }}>
          <span className="logo" style={{ background: 'var(--wood)' }}>+</span>
          <span><b>And more</b><span className="s">Schools, academies, retail and healthcare clients through WebixPK and Dione Software</span></span>
        </span>
      </div>
    </section>
  )
}

export function Erp() {
  return (
    <section className="card" id="erp">
      <Head icon="◆" title="Flagship · Super System — Real Estate ERP & CRM"><small>PHP · Yii2 · MySQL · REST</small></Head>
      <div className="flag-intro">
        <p>{erp.intro}</p>
        <div className="kpis">{erp.kpis.map(([n, l]) => <div key={l}><b>{n}</b><span>{l}</span></div>)}</div>
      </div>
      <div className="mods">
        {erp.modules.map(([t, d]) => <div className="mod" key={t}><strong>{t}</strong><small>{d}</small></div>)}
      </div>
      <ul className="hl">{erp.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
      <div className="stack">{erp.stack.map((s) => <span key={s}>{s}</span>)}</div>
    </section>
  )
}

export function Finance() {
  return (
    <section className="card" id="finance">
      <Head icon="₨" title="Finance & Accounting Module — double-entry core"><small>Built inside Super System</small></Head>
      <div className="fin-top">
        <div>
          <p>{finance.intro}</p>
          <div className="ledger">
            <div className="lh dr"><span>Debit (Dr)</span><span>PKR</span></div>
            <div className="lh"><span>Credit (Cr)</span><span>PKR</span></div>
            <div className="lr dr"><span>Bank — current account</span><b>200,000</b></div>
            <div className="lr"><span>Member receivable — installment</span><b>200,000</b></div>
            <div className="lr dr tot"><span>Total debits</span><b>200,000</b></div>
            <div className="lr tot"><span>Total credits</span><b>200,000</b></div>
          </div>
        </div>
        <div className="fkpis">{finance.kpis.map(([n, l]) => <div key={l}><b>{n}</b><span>{l}</span></div>)}</div>
      </div>
      <div className="fgrid">
        {finance.modules.map(([ic, t, d]) => (
          <div className="fmod" key={t}><strong><em>{ic}</em>{t}</strong><small>{d}</small></div>
        ))}
      </div>
      <div className="reports">
        {finance.reports.map(([t, items]) => <div className="rep" key={t}><b>{t}</b><Chips items={items} /></div>)}
      </div>
    </section>
  )
}

export function Projects() {
  const [f, setF] = useState('all')
  return (
    <section className="card" id="projects">
      <Head icon="▦" title="Other systems & products">
        <div className="filters">
          {projectFilters.map(([k, l]) => (
            <button key={k} className={f === k ? 'on' : undefined} onClick={() => setF(k)}>{l}</button>
          ))}
        </div>
      </Head>
      <div className="grid3">
        {projects.filter((p) => f === 'all' || p.c === f).map((p) => (
          <article className="proj" key={p.title}>
            <div className="pt">{p.type}</div>
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
            <ul>{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
            <div className="stack">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
          </article>
        ))}
      </div>
    </section>
  )
}

export function Practices() {
  return (
    <section className="card" id="practices">
      <Head icon="⚙" title="How I build software" />
      <div className="grid4">
        {practices.map(([t, d]) => <div className="prac" key={t}><strong>{t}</strong><p>{d}</p></div>)}
      </div>
    </section>
  )
}

export function Cta() {
  return (
    <section className="cta">
      <div>
        <h2>Let's build something that runs your business better.</h2>
        <p>Open to full-time roles, remote positions and project work: ERP/CRM, finance systems, integrations, automation and mobile apps.</p>
      </div>
      <div className="btns">
        <a className="btn" href={profile.cv} download="Qamar-Ali-CV.pdf">⤓ Download CV</a>
        <a className="btn o" href={`mailto:${profile.email}`}>Email me</a>
        <a className="btn o" href={profile.linkedin} target="_blank" rel="noopener">LinkedIn</a>
        <a className="btn o" href={profile.github} target="_blank" rel="noopener">GitHub</a>
      </div>
    </section>
  )
}
