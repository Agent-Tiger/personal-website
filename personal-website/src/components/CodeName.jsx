import { useEffect, useRef } from 'react'

const CHARS = '####{}[]()<>/=+*;:$%01&!?'
const LEVELS = 6 // five greys, then orange
const FACE = '500 {s}px Newsreader, Georgia, serif'
const TRACK = 0.045

/* The name, set in tiny characters of code. A bright band sweeps through it now
   and then, and characters near the mouse turn orange and change. */
export default function CodeName({ text }) {
  const box = useRef(null)
  const cv = useRef(null)

  useEffect(() => {
    const c = cv.current, g = c.getContext('2d')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const mouse = { x: -999, y: -999 }
    let raf = 0, S = null, alive = true, seen = true, wide = 0, born = performance.now()

    const build = () => {
      const w = box.current.clientWidth
      if (!w) return
      wide = w
      const d = Math.min(3, window.devicePixelRatio || 1)
      const font = (s) => FACE.replace('{s}', s)
      const lines = w < 560 ? text.split(' ') : [text]
      // letter widths change a little with size in this typeface, so measure twice
      let fs = 100, unit = 5
      for (let i = 0; i < 3; i++) {
        g.font = font(fs); g.letterSpacing = `${-fs * TRACK}px`
        unit = Math.max(...lines.map((l) => g.measureText(l).width)) / fs
        fs = w / (unit + 0.22)
      }
      const lead = fs * 0.84, last = g.measureText(lines[lines.length - 1]).width
      const cssW = Math.ceil(fs * unit + 2), cssH = Math.ceil(fs * 0.8 + lead * (lines.length - 1))
      box.current.style.setProperty('--dot', `${last + fs * 0.08}px`)
      const cw = Math.max(3.1, fs * 0.034), ch = cw * 1.5
      c.width = cssW * d; c.height = cssH * d
      c.style.width = cssW + 'px'; c.style.height = cssH + 'px'
      box.current.style.setProperty('--fs', fs + 'px')
      const make = (a, b) => { const k = document.createElement('canvas'); k.width = Math.ceil(a); k.height = Math.ceil(b); return k }
      const mask = make(c.width, c.height), mg = mask.getContext('2d', { willReadFrequently: true })
      mg.scale(d, d); mg.font = font(fs); mg.letterSpacing = `${-fs * TRACK}px`; mg.fillStyle = '#ededed'
      lines.forEach((l, i) => mg.fillText(l, 0, fs * 0.76 + i * lead))
      const img = mg.getImageData(0, 0, mask.width, mask.height).data
      const pw = Math.ceil(cw * d), ph = Math.ceil(ch * d)
      const atlas = make(pw * CHARS.length, ph * LEVELS), ag = atlas.getContext('2d')
      ag.font = `700 ${ph * 0.98}px 'Space Mono', monospace`; ag.textAlign = 'center'; ag.textBaseline = 'middle'
      for (let l = 0; l < LEVELS; l++) for (let i = 0; i < CHARS.length; i++) {
        ag.fillStyle = l === LEVELS - 1 ? '#ff8a3d' : `rgba(255,255,255,${0.6 + l * 0.1})`
        ag.fillText(CHARS[i], (i + 0.5) * pw, (l + 0.54) * ph)
      }
      const cells = []
      for (let y = 0; y * ph < mask.height; y++) for (let x = 0; x * pw < mask.width; x++) {
        let hit = false
        for (let j = 0; j < 4 && !hit; j++) for (let i = 0; i < 4; i++) {
          const px = Math.min(mask.width - 1, (x * pw + ((i + 0.5) * pw) / 4) | 0), py = Math.min(mask.height - 1, (y * ph + ((j + 0.5) * ph) / 4) | 0)
          if (img[(py * mask.width + px) * 4 + 3] > 60) { hit = true; break }
        }
        if (hit) cells.push({ x: x * pw, y: y * ph, i: (Math.random() * CHARS.length) | 0, b: (Math.random() * 3.4) | 0, l: -1, r: Math.random() })
      }
      const layer = make(mask.width, mask.height)
      S = { d, pw, ph, mask, atlas, cells, layer, lg: layer.getContext('2d') }
      if (still) paint(born + 9000)
    }

    const put = (q, l) => {
      const { lg, pw, ph, atlas } = S
      lg.clearRect(q.x, q.y, pw, ph)
      if (l >= 0) lg.drawImage(atlas, q.i * pw, l * ph, pw, ph, q.x, q.y, pw, ph)
      q.l = l
    }
    const paint = (now) => {
      const t = (now - born) / 1000, { d, cells, mask, layer } = S, W = mask.width
      const sweep = still ? -1e4 : (((t + 3.2) % 7) / 2.4) * (W * 1.3) - W * 0.15
      const shown = still ? 1e9 : (t - 0.15) * W * 0.95
      const R = 64 * d
      for (const q of cells) {
        if (q.x + q.r * W * 0.12 > shown) { if (q.l !== -1) put(q, -1); continue }
        const dx = q.x - mouse.x * d, dy = q.y - mouse.y * d
        const hot = dx * dx + dy * dy < R * R * (0.35 + q.r * 0.65)
        const band = Math.abs(q.x + q.y * 0.5 - sweep) < W * 0.05 * (0.4 + q.r)
        const l = hot ? LEVELS - 1 : band ? 4 : q.b
        const flip = !still && Math.random() < (hot || band ? 0.14 : 0.0025)
        if (flip) q.i = (Math.random() * CHARS.length) | 0
        if (flip || l !== q.l) put(q, l)
      }
      g.globalCompositeOperation = 'source-over'
      g.clearRect(0, 0, c.width, c.height)
      g.drawImage(layer, 0, 0)
      g.globalCompositeOperation = 'destination-in'
      g.drawImage(mask, 0, 0)
      // a faint solid letter behind the characters keeps the name easy to read
      g.globalCompositeOperation = 'destination-over'
      g.globalAlpha = still ? 0.3 : 0.3 * Math.min(1, Math.max(0, t - 0.5))
      g.drawImage(mask, 0, 0)
      g.globalAlpha = 1
    }
    let odd = 0
    const loop = (now) => { if (seen && S && (odd ^= 1)) paint(now); raf = requestAnimationFrame(loop) }

    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting })
    io.observe(c)
    const ro = new ResizeObserver(() => { if (box.current && box.current.clientWidth !== wide) build() })
    const go = () => { if (!alive) return; build(); ro.observe(box.current); if (!still) raf = requestAnimationFrame(loop) }
    const faces = [document.fonts.load(FACE.replace('{s}', 100), text), document.fonts.load("700 20px 'Space Mono'", CHARS), document.fonts.load('600 100px Newsreader', text)]
    Promise.race([Promise.allSettled(faces), new Promise((r) => setTimeout(r, 1500))]).then(go)
    const move = (e) => { const r = c.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top }
    window.addEventListener('pointermove', move, { passive: true })
    return () => { alive = false; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); window.removeEventListener('pointermove', move) }
  }, [text])

  return (
    <h1 className="hero-name" ref={box} aria-label={text}>
      <canvas ref={cv} aria-hidden="true" />
      <span className="hero-point" aria-hidden="true" />
    </h1>
  )
}
