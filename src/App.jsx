import { useEffect, useRef } from 'react'
import { Hero, QuickNav } from './components/Hero.jsx'
import { Sidebar } from './components/Sidebar.jsx'
import { Screens } from './components/Screens.jsx'
import { CvModal } from './components/CvModal.jsx'
import { About, Experience, Clients, Erp, Finance, Projects, Practices, Cta } from './components/Sections.jsx'

// Sidebar follows the page in both directions: pinned at the top when it fits, otherwise it scrolls
// with the content until its top or bottom edge reaches the screen, then stays there (no inner scrollbar).
function useFollowingSidebar(asideRef, layoutRef) {
  useEffect(() => {
    const aside = asideRef.current, lay = layoutRef.current
    if (!aside || !lay) return
    const TOP = 48, GAP = 10
    let off = 0, frame = 0
    const update = () => {
      frame = 0
      if (window.innerWidth <= 920) { aside.style.top = ''; off = 0; return }
      const vh = window.innerHeight, h = aside.offsetHeight
      const L = lay.getBoundingClientRect(), r = aside.getBoundingClientRect()
      const max = Math.max(0, L.height - h)
      if (h <= vh - TOP - GAP) off = -L.top + TOP
      else if (r.bottom < vh - GAP) off += (vh - GAP) - r.bottom
      else if (r.top > TOP) off -= r.top - TOP
      off = Math.max(0, Math.min(max, off))
      aside.style.top = `${Math.round(off)}px`
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    window.addEventListener('load', schedule)
    update()
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      window.removeEventListener('load', schedule)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [asideRef, layoutRef])
}

export default function App() {
  const asideRef = useRef(null)
  const layoutRef = useRef(null)
  useFollowingSidebar(asideRef, layoutRef)

  return (
    <>
    <div className="page">
      <Hero />
      <QuickNav />
      <div className="layout" ref={layoutRef}>
        <Sidebar ref={asideRef} />
        <main>
          <About />
          <Experience />
          <Clients />
          <Erp />
          <Screens />
          <Finance />
          <Projects />
          <Practices />
          <Cta />
        </main>
      </div>
      <footer>© {new Date().getFullYear()} Qamar Ali · Software Engineer · Islamabad, Pakistan</footer>
    </div>
    <CvModal />
    <div className="shield-msg" aria-hidden="true">Content is protected. Return to the page to continue viewing.</div>
    </>
  )
}
