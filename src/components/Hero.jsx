import { experienceShort } from '../experience.js'
import { SecureImg } from './SecureImg.jsx'
import { profile, pills, stats, nav } from '../data.jsx'

export function Hero() {
  return (
    <header className="hero" id="top">
      <SecureImg className="avatar" src={profile.photo} alt={profile.name} />
      <div>
        <div className="eyebrow">{profile.eyebrow}</div>
        <h1>{profile.name}</h1>
        <div className="role">{profile.role}&nbsp;&nbsp;|&nbsp;&nbsp;{profile.focus}</div>
        <div className="tag">{profile.tagline}</div>
        <div className="pills">
          {pills.map((p) => <span className="pill" key={p}>{p}</span>)}
          <span className="pill ok">● Open to opportunities</span>
          <a className="pill cv" href={profile.cv} download="Qamar-Ali-CV.pdf">⤓ Download CV</a>
        </div>
      </div>
      <div className="stats">
        {stats.map(([n, l]) => <div className="stat" key={l}><b>{n === 'auto:experience' ? experienceShort() : n}</b><span>{l}</span></div>)}
      </div>
    </header>
  )
}

export function QuickNav() {
  return (
    <nav className="qnav">
      {nav.map(([id, label]) => <a href={`#${id}`} key={id}>{label}</a>)}
      <a className="cv" href={profile.cv} download="Qamar-Ali-CV.pdf">⤓ Download CV</a>
    </nav>
  )
}
