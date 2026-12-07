import { useEffect, useRef, useState } from 'react'

// Images are fetched in the background and shown through temporary blob: URLs, so the real file
// paths never appear in the page markup, "Copy image address" or "Open image in new tab".
// Lazy images are only fetched when they come near the screen.
const cache = new Map()

function load(src) {
  if (!cache.has(src)) {
    cache.set(src, fetch(src, { credentials: 'same-origin' })
      .then((r) => (r.ok ? r.blob() : Promise.reject(new Error(r.status))))
      .then((b) => URL.createObjectURL(b))
      .catch((e) => { cache.delete(src); throw e }))
  }
  return cache.get(src)
}

export function SecureImg({ src, lazy = false, alt = '', className, ...rest }) {
  const ref = useRef(null)
  const [url, setUrl] = useState(null)
  const [near, setNear] = useState(!lazy)

  useEffect(() => {
    if (near || !ref.current) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect() } }, { rootMargin: '400px' })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [near])

  useEffect(() => {
    if (!near) return
    let alive = true
    load(src).then((u) => { if (alive) setUrl(u) }).catch(() => {})
    return () => { alive = false }
  }, [src, near])

  return (
    <img
      ref={ref}
      src={url || undefined}
      alt={alt}
      className={`${className || ''} secure${url ? ' ready' : ''}`.trim()}
      draggable="false"
      onContextMenu={(e) => e.preventDefault()}
      {...rest}
    />
  )
}
