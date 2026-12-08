import { useEffect, useState } from 'react'
import { SecureImg } from './SecureImg.jsx'
import { profile } from '../data.jsx'

// Any "View CV" button calls openCv(); the modal listens for the event.
export const openCv = () => window.dispatchEvent(new Event('cv:open'))

export function CvButton({ className, children = 'View CV' }) {
  return (
    <button type="button" className={className} onClick={openCv}>
      <span aria-hidden="true">◫</span> {children}
    </button>
  )
}

// View-only CV: shown as protected images (no PDF file, no download, no print).
export function CvModal() {
  const [open, setOpen] = useState(false)
  const [zoom, setZoom] = useState(false)

  useEffect(() => {
    const show = () => { setOpen(true); setZoom(false) }
    window.addEventListener('cv:open', show)
    return () => window.removeEventListener('cv:open', show)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [open])

  if (!open) return null
  return (
    <div className="cvm" role="dialog" aria-modal="true" aria-label="Curriculum vitae" onClick={(e) => e.target === e.currentTarget && setOpen(false)}>
      <div className="cvm-box">
        <div className="cvm-bar">
          <div className="cvm-title"><b>{profile.name}</b> — Curriculum Vitae <span className="cvm-tag">View only</span></div>
          <div className="cvm-actions">
            <button type="button" onClick={() => setZoom((z) => !z)}>{zoom ? '− Fit to screen' : '+ Zoom in'}</button>
            <a href={`mailto:${profile.email}?subject=CV%20request`}>✉ Request a copy</a>
            <button type="button" className="cvm-x" aria-label="Close" onClick={() => setOpen(false)}>×</button>
          </div>
        </div>
        <div className={`cvm-body${zoom ? ' zoom' : ''}`}>
          <div className="cvm-page">
            <SecureImg src="/cv/page-1.webp" alt={`${profile.name} CV`} />
            <div className="cvm-mark" aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>
  )
}
