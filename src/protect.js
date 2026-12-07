// Content protection (deterrents). A public website cannot fully stop a determined visitor:
// the browser must download everything it shows, and OS / phone screenshots happen outside the page.
// These measures block the common ways of inspecting, saving and capturing the page.

const SHIELD_MS = 1800

function shield(on) {
  document.documentElement.classList.toggle('shield', on)
}

function flashShield() {
  shield(true)
  clearTimeout(flashShield.t)
  flashShield.t = setTimeout(() => { if (document.hasFocus()) shield(false) }, SHIELD_MS)
}

function blockedKey(e) {
  const k = (e.key || '').toLowerCase()
  const mod = e.ctrlKey || e.metaKey
  if (k === 'f12') return true
  if (mod && e.shiftKey && ['i', 'j', 'c', 'k', 'e', 'm', 's'].includes(k)) return true // devtools, screenshot tools
  if (mod && e.altKey && ['i', 'j', 'c'].includes(k)) return true                       // macOS devtools
  if (mod && ['u', 's', 'p'].includes(k)) return true                                    // view source, save, print
  return false
}

export function enableProtection() {
  if (import.meta.env.DEV) return // keep the dev server usable

  // no text selection, copying or cutting (form fields excepted)
  document.documentElement.classList.add('noselect')
  const editable = (t) => t && (t.closest && t.closest('input, textarea, [contenteditable="true"]'))
  ;['selectstart', 'copy', 'cut'].forEach((ev) =>
    document.addEventListener(ev, (e) => { if (!editable(e.target)) e.preventDefault() }, true))
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && ['a', 'c', 'x'].includes((e.key || '').toLowerCase()) && !editable(e.target)) e.preventDefault()
  }, true)

  // right-click, image drag and long-press menus
  document.addEventListener('contextmenu', (e) => e.preventDefault())
  document.addEventListener('dragstart', (e) => { if (e.target.tagName === 'IMG') e.preventDefault() })

  // inspect / view-source / save / print shortcuts
  document.addEventListener('keydown', (e) => {
    if (blockedKey(e)) { e.preventDefault(); e.stopPropagation() }
    // Win+Shift+S (Snipping Tool) and macOS Cmd+Shift+3/4/5 screenshots
    if ((e.metaKey && e.shiftKey && ['3', '4', '5', 's'].includes(e.key.toLowerCase())) || e.key === 'Meta') flashShield()
  }, true)

  // PrintScreen: hide the page and wipe the clipboard copy
  document.addEventListener('keyup', (e) => {
    if (e.key === 'PrintScreen') {
      flashShield()
      try { navigator.clipboard && navigator.clipboard.writeText('') } catch { /* ignore */ }
    }
  }, true)

  // screenshot tools and screen recorders take focus away from the page: hide content while unfocused
  window.addEventListener('blur', () => shield(true))
  window.addEventListener('focus', () => setTimeout(() => shield(false), 150))
  document.addEventListener('visibilitychange', () => shield(document.visibilityState !== 'visible'))

  // printing / "Save as PDF"
  window.addEventListener('beforeprint', () => shield(true))
  window.addEventListener('afterprint', () => shield(false))
}
