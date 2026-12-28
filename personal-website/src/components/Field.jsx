import { useEffect, useRef } from 'react'
import { makeRecorder, ribbon, corridor, ring, market, dotText } from '../art/scenes'
import { dotPainter } from '../art/dots'
import { startScroll, step } from '../scroll'

const SCENES = { ribbon, corridor, ring, market, talk: dotText("let's talk") }
const TEXT = '.section > *, .plate-caption, .hero-name, .hero-sub, .hero-body, .hero-meta, .footer-container, .footer-hint'
const clamp = (x) => (x < 0 ? 0 : x > 1 ? 1 : x)
const smooth = (x) => { x = clamp(x); return x * x * (3 - 2 * x) }

/* One field of dots behind the whole page. Elements marked data-scene are the
   stops. Between two stops every dot travels from its place in one scene to its
   place in the next. Dots always part around text. The orange dot finishes the
   name, rests under the open tab, and joins each scene while it fills the screen. */
export default function Field() {
  const cv = useRef(null)
  const orb = useRef(null)

  useEffect(() => {
    const c = cv.current
    const paint = dotPainter(c)
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const rec = [makeRecorder(), makeRecorder()]
    const p = { x: 0, y: 0, tx: 0, ty: 0, k: 0, on: false }
    const born = performance.now()
    const hash = new Float32Array(26000).map(() => Math.random())
    const point = document.querySelector('.hero-point')
    const o = { x: -1, y: 0, r: 0 }
    let W = 0, H = 0, D = 1, stops = [], text = [], states = {}, raf = 0, last = born

    const measure = () => {
      const y = window.scrollY
      const box = (el) => { const r = el.getBoundingClientRect(); return { el, x: r.left, r: r.right, top: r.top + y, bottom: r.bottom + y } }
      stops = [...document.querySelectorAll('[data-scene]')].map((el, i, all) => {
        const b = box(el)
        const end = Math.max(b.top, b.bottom - H)
        // scenes form once the text before them is leaving, and break up before the next text arrives
        return { name: el.dataset.scene, from: i ? b.top + H * 0.12 : 0, to: !i ? 0 : i === all.length - 1 ? end : Math.max(b.top + H * 0.13, end - H * 0.3) }
      })
      text = [...document.querySelectorAll(TEXT)].map((el) => ({ ...box(el), live: el.matches('.plate-caption') }))
      const meta = document.querySelector('.hero-meta').getBoundingClientRect(), name = document.querySelector('.hero-name').getBoundingClientRect()
      if (states.ribbon) states.ribbon.room = [meta.bottom + y + 6, name.top + y - 4]
    }
    const resize = () => {
      D = Math.min(1.75, window.devicePixelRatio || 1)
      W = document.documentElement.clientWidth
      H = window.innerHeight
      c.width = W * D
      c.height = H * D
      states = Object.fromEntries(Object.entries(SCENES).map(([k, s]) => [k, s.init(W, H)]))
      measure()
    }

    const draw = (now, dt) => {
      const t = still ? 9 : (now - born) / 1000 + 6
      const ease = (k) => 1 - Math.exp(-dt * k)
      p.x += (p.tx - p.x) * ease(8)
      p.y += (p.ty - p.y) * ease(8)
      p.k += ((p.on ? 1 : 0) - p.k) * ease(4)
      const y = window.scrollY
      let a = stops[0], b = null, e = 0
      for (let i = 0; i < stops.length; i++) {
        if (y > stops[i].to && stops[i + 1]) {
          a = stops[i]; b = stops[i + 1]; e = (y - a.to) / Math.max(1, b.from - a.to)
          if (e >= 1) { a = b; b = null; e = 0 }
        }
      }
      if (!a) return
      const away = b ? Math.min(y - a.to, b.from - y) : 0 // pixels to the nearest full scene
      const near = smooth(1 - away / (H * 0.5))
      const light = 0.3 + 0.7 * near

      const [A, B] = rec
      A.reset()
      SCENES[a.name].draw(A, states[a.name], t, W, H, p)
      if (b) { B.reset(); SCENES[b.name].draw(B, states[b.name], t, W, H, p) }
      const n = b ? Math.max(A.n, B.n) : A.n
      const rise = still ? 1 : clamp((now - born) / 1500)
      const out = paint?.data
      let m = 0
      if (out) {
        for (let i = 0; i < n; i++) {
          let x, yy, w, h, al
          if (b) {
            const ia = i < A.n ? i : i % A.n, ib = i < B.n ? i : i % B.n
            const q = smooth(e * 1.7 - hash[i] * 0.7)
            al = (i < A.n ? A.A[ia] : 0) * (1 - q) + (i < B.n ? B.A[ib] : 0) * q
            if (al * light < 0.02) continue
            const drift = 4 * q * (1 - q)
            x = A.X[ia] + (B.X[ib] - A.X[ia]) * q
            yy = A.Y[ia] + (B.Y[ib] - A.Y[ia]) * q
            if (drift > 0.01) { x += Math.sin(i * 12.9 + t * 0.2) * drift * W * 0.1; yy += Math.cos(i * 7.7 + t * 0.17) * drift * H * 0.16 }
            w = A.RW[ia] + (B.RW[ib] - A.RW[ia]) * q
            h = A.RH[ia] + (B.RH[ib] - A.RH[ia]) * q
          } else { x = A.X[i]; yy = A.Y[i]; w = A.RW[i]; h = A.RH[i]; al = A.A[i] }
          if (rise < 1) { const s = smooth(rise * 1.6 - hash[i] * 0.6); al *= s; yy += (1 - s) * 60 * (hash[i] - 0.3) }
          al *= light
          if (al < 0.02 || w < 0.05 || x < -9 || x > W + 9 || yy < -9 || yy > H + 9) continue
          out[m] = x; out[m + 1] = yy; out[m + 2] = w; out[m + 3] = h; out[m + 4] = al
          m += 5
        }
        const clear = []
        for (const r of text) {
          if (r.live) { const q = r.el.getBoundingClientRect(); if (q.bottom > -50 && q.top < H + 50) clear.push([q.left, q.top, q.right, q.bottom]) }
          else if (r.bottom - y > -50 && r.top - y < H + 50) clear.push([r.x, r.top - y, r.r, r.bottom - y])
        }
        paint.paint(m / 5, W, H, D, clear)
      }

      // the orange dot
      const spot = (name) => {
        if (name === 'ribbon') {
          const r = point.getBoundingClientRect()
          return { x: r.left + r.width / 2, y: r.top + r.height / 2, r: r.width / 2 }
        }
        return SCENES[name].mark(states[name], t, W, H)
      }
      let g = spot(b && e > 0.5 ? b.name : a.name)
      const tab = document.querySelector('.nav-tab.active')
      const hold = smooth(1.15 - away / (H * 0.28))
      if (tab && hold < 1) {
        const r = tab.getBoundingClientRect(), x = r.left + r.width / 2, ty = r.bottom - 9
        g = { x: x + (g.x - x) * hold, y: ty + (g.y - ty) * hold, r: 3 + (g.r - 3) * hold }
      }
      const k = o.x < 0 || still || !tab ? 1 : ease(13)
      o.x += (g.x - o.x) * k; o.y += (g.y - o.y) * k; o.r += (g.r - o.r) * k
      orb.current.style.transform = `translate3d(${o.x}px, ${o.y}px, 0) scale(${o.r / 20})`
    }
    const loop = (now) => {
      const dt = Math.min(0.06, Math.max(0.001, (now - last) / 1000))
      last = now
      step(dt)
      draw(now, dt)
      raf = requestAnimationFrame(loop)
    }

    resize()
    let alive = true
    const stopScroll = startScroll()
    const onScroll = () => { if (still) draw(performance.now(), 0.016) }
    Promise.allSettled([document.fonts?.load('600 100px Newsreader', "let's talk"), document.fonts?.ready]).then(() => { if (alive) { resize(); onScroll() } })
    const ro = new ResizeObserver(() => { measure(); onScroll() })
    ro.observe(document.body)
    ro.observe(document.querySelector('.hero-name'))
    if (still) onScroll(); else raf = requestAnimationFrame(loop)

    const move = (e) => {
      p.tx = e.clientX; p.ty = e.clientY
      if (p.k < 0.01) { p.x = p.tx; p.y = p.ty }
      p.on = true
    }
    const off = (e) => { if (e.type === 'pointerleave' || e.pointerType !== 'mouse') p.on = false }
    const size = () => { resize(); onScroll() }
    window.addEventListener('resize', size)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerup', off)
    document.documentElement.addEventListener('pointerleave', off)
    return () => {
      alive = false
      cancelAnimationFrame(raf)
      stopScroll()
      ro.disconnect()
      window.removeEventListener('resize', size)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', off)
      document.documentElement.removeEventListener('pointerleave', off)
    }
  }, [])

  return (
    <>
      <canvas ref={cv} className="field" aria-hidden="true" />
      <div ref={orb} className="orb" aria-hidden="true"><i /></div>
    </>
  )
}
