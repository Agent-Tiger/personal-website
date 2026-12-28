/* Eased wheel scrolling. The dot field calls step() once per frame, right before
   it draws, so the page and the dots always move together. Touch, keyboard and
   the scrollbar keep their normal behaviour. */
const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
let target = 0, pos = 0, on = false

const max = () => document.documentElement.scrollHeight - window.innerHeight
export function glideTo(y) {
  if (still()) { window.scrollTo(0, y); return }
  if (!on) pos = window.scrollY
  target = Math.max(0, Math.min(max(), y))
  on = true
}
export function step(dt) {
  if (!on) return
  pos += (target - pos) * (1 - Math.exp(-dt * 10))
  if (Math.abs(target - pos) < 0.4) { pos = target; on = false }
  window.scrollTo(0, pos)
}
export function startScroll() {
  if (still()) return () => {}
  const wheel = (e) => {
    if (e.ctrlKey || e.shiftKey || e.defaultPrevented || !e.deltaY || e.target.closest?.('.palette-backdrop')) return
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return
    e.preventDefault()
    const d = e.deltaY * (e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? window.innerHeight : 1)
    glideTo((on ? target : window.scrollY) + d)
  }
  const click = (e) => {
    const a = e.target.closest?.('a[href^="#"]')
    if (!a || e.ctrlKey || e.metaKey) return
    const el = document.getElementById(a.getAttribute('href').slice(1))
    if (!el) return
    e.preventDefault()
    glideTo(el.getBoundingClientRect().top + window.scrollY - 64)
  }
  const stop = () => { on = false }
  window.addEventListener('wheel', wheel, { passive: false })
  document.addEventListener('click', click)
  window.addEventListener('keydown', stop)
  window.addEventListener('pointerdown', stop)
  window.addEventListener('touchstart', stop, { passive: true })
  return () => {
    window.removeEventListener('wheel', wheel)
    document.removeEventListener('click', click)
    window.removeEventListener('keydown', stop)
    window.removeEventListener('pointerdown', stop)
    window.removeEventListener('touchstart', stop)
  }
}
