import { SecureImg } from './SecureImg.jsx'
import { useCallback, useEffect, useState } from 'react'
import { screens, biometric } from '../data.jsx'

export function Screens() {
  const [cur, setCur] = useState(-1) // -1 = lightbox closed
  const open = cur >= 0
  const n = screens.length
  const go = useCallback((d) => setCur((c) => (c + d + n) % n), [n])
  const close = useCallback(() => setCur(-1), [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowLeft') go(-1)
      if (e.key === 'ArrowRight') go(1)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, go, close])

  const s = open ? screens[cur] : null

  return (
    <section className="card" id="screens">
      <div className="h"><h2><i>▣</i>Inside Super System — live screens</h2><small>Click any screen to enlarge · ← → to browse</small></div>
      <div className="gallery">
        {screens.map(([file, title, desc, wide], i) => (
          <button className={`shot${wide ? ' wide' : ''}`} key={file} onClick={() => setCur(i)}>
            <SecureImg lazy src={`/screens/${file}-thumb.webp`} alt={title} />
            <div><b>{title}</b><span>{desc}</span></div>
          </button>
        ))}
      </div>
      <div className="bio">
        <div className="bio-head"><span className="bio-ic">◉</span><div><b>{biometric.title}</b><p>{biometric.intro}</p></div></div>
        <ol className="bio-steps">
          {biometric.steps.map(([t, d], i) => <li key={t}><em>{i + 1}</em><div><strong>{t}</strong><span>{d}</span></div></li>)}
        </ol>
        <ul className="bio-points">{biometric.points.map((p) => <li key={p}>{p}</li>)}</ul>
      </div>
      <p className="note">Screens are from live client deployments of Super System and CG Biometric, with personal data (names, CNICs, contact details, bank accounts and fingerprints) blurred.</p>

      <div className={`lb${open ? ' on' : ''}`} role="dialog" aria-modal="true" onClick={(e) => e.target === e.currentTarget && close()}>
        <button className="x" aria-label="Close" onClick={close}>×</button>
        <button className="pv" aria-label="Previous" onClick={() => go(-1)}>‹</button>
        {s && <SecureImg key={s[0]} src={`/screens/${s[0]}.webp`} alt={s[1]} />}
        {s && <p><b>{s[1]}</b> — {s[2]}</p>}
        <button className="nx" aria-label="Next" onClick={() => go(1)}>›</button>
      </div>
    </section>
  )
}
