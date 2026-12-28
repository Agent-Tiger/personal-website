/* ═══════════════════════════════════════════════════
   Generative dot scenes. Each scene has:
     init(W, H)                       -> state (built once per resize)
     draw(B, state, t, W, H, pointer) -> pushes dots into batcher B
   ═══════════════════════════════════════════════════ */

const TAU = Math.PI * 2

function rng(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const clamp = (x, a, b) => (x < a ? a : x > b ? b : x)
const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1)
  return t * t * (3 - 2 * t)
}
const mod = (a, n) => ((a % n) + n) % n

/* Pushes a point away from the (eased) pointer. Writes into out. */
const out = { x: 0, y: 0 }
function repel(x, y, p, R = 120, F = 34) {
  out.x = x
  out.y = y
  if (p.k < 0.01) return out
  const dx = x - p.x
  const dy = y - p.y
  const d2 = dx * dx + dy * dy
  if (d2 > R * R) return out
  const d = Math.sqrt(d2) || 1
  const k = 1 - d / R
  out.x += (dx / d) * k * k * F * p.k
  out.y += (dy / d) * k * k * F * p.k
  return out
}

/* Collects dots into a few alpha buckets so each frame is ~10 fill calls. */
export function makeBatcher(levels = 10) {
  let paths = []
  return {
    reset() {
      paths = Array.from({ length: levels + 1 }, () => null)
    },
    add(x, y, r, a) {
      if (a <= 0.01 || r <= 0.05) return
      const li = clamp(Math.ceil(a * levels), 1, levels)
      const p = paths[li] || (paths[li] = new Path2D())
      if (r < 1.15) p.rect(x - r, y - r, r * 2, r * 2)
      else { p.moveTo(x + r, y); p.arc(x, y, r, 0, TAU) }
    },
    rect(x, y, w, h, a) {
      if (a <= 0.01) return
      const li = clamp(Math.ceil(a * levels), 1, levels)
      const p = paths[li] || (paths[li] = new Path2D())
      p.rect(x, y, w, h)
    },
    flush(ctx, color) {
      ctx.fillStyle = color
      for (let i = 1; i <= levels; i++) {
        if (!paths[i]) continue
        ctx.globalAlpha = i / levels
        ctx.fill(paths[i])
      }
      ctx.globalAlpha = 1
    },
  }
}

/* ── 1. twisting ribbon that frays into dust, then a dotted tail ── */
export const ribbon = {
  init(W) {
    const r = rng(7)
    const cols = W < 700 ? 150 : 270
    const rows = W < 700 ? 16 : 24
    const pts = []
    for (let i = 0; i < cols; i++)
      for (let j = 0; j < rows; j++)
        pts.push({ i, u: i / (cols - 1), v: j / (rows - 1), a: r() - 0.5, b: r(), c: r() })
    return { pts }
  },
  draw(B, s, t, W, H, p) {
    const mobile = W < 700
    const base = H * (mobile ? 0.34 : 0.4)
    const amp = H * 0.12
    const size = mobile ? 0.8 : 0.95
    for (const q of s.pts) {
      const u = q.u
      const cy = base + Math.sin(u * 5.0 - t * 0.32) * amp * (0.35 + 0.65 * u) - smooth(0.2, 0.6, u) * H * 0.06
      const grow = smooth(0.04, 0.58, u) * (1 - smooth(0.7, 0.9, u))
      const width = H * (0.012 + 0.34 * grow)
      const twist = Math.cos(u * 3.4 - t * 0.21 + 0.6)
      let x = -W * 0.02 + u * W * 1.04
      let y = cy + (q.v - 0.5) * width * twist

      const d = smooth(0.5, 0.7, u) * (1 - smooth(0.78, 0.93, u))
      if (d > 0) {
        if (q.c < d * 0.5) continue
        x += q.a * d * W * 0.06 + Math.sin(t * 0.7 + q.c * TAU) * d * 7
        y -= q.b * q.b * d * H * 0.26 * (q.v < 0.5 ? 1 : 0.35)
        y += Math.cos(t * 0.5 + q.c * 9) * d * 5
      }
      // the far tail thins into a dotted line whose spacing widens
      if (u > 0.9 && q.i % Math.round(1 + (u - 0.9) * 70) !== 0) continue

      const o = repel(x, y, p)
      const shade = 0.16 + 0.74 * Math.abs(twist) * (0.3 + 0.7 * q.v)
      B.add(o.x, o.y, size, shade * (1 - 0.35 * d))
    }
  },
}

/* ── 2. corridor of dot panels rushing toward the viewer ── */
export const corridor = {
  init() {
    const r = rng(3)
    const N = 14
    const gap = 1.45
    const panels = []
    for (const side of [-1, 1])
      for (let k = 0; k < N; k++)
        panels.push({ side, z: k * gap + (side > 0 ? gap / 2 : 0), skip: Math.floor(r() * 5) })
    return { panels, L: N * gap }
  },
  draw(B, s, t, W, H, p) {
    const cx = W * 0.5
    const cy = H * 0.5
    const f = H * 0.95
    const speed = 0.55
    const ROWS = 34

    for (const pa of s.panels) {
      const z0 = mod(pa.z - t * speed, s.L) + 0.3
      const X = pa.side * 1.3
      for (let dc = 0; dc < 11; dc++) {
        const z = z0 + dc * 0.085
        const sc = f / z
        const fade = Math.min(1, 4.5 / z) * smooth(0.3, 0.5, z)
        if (fade < 0.02) continue
        const rr = clamp(0.0042 * sc, 0.4, 3.6)
        for (let row = 0; row < ROWS; row++) {
          if (row % 9 === 8 || (row + pa.skip) % 17 === 0) continue
          const Y = -1.05 + (row / (ROWS - 1)) * 2.1
          const o = repel(cx + X * sc, cy + Y * sc, p, 140, 26)
          B.rect(o.x, o.y - rr / 2, rr * 2.4, rr, fade)
        }
      }
    }

    // floor: radial dotted lines into the vanishing point
    for (let i = -9; i <= 9; i++) {
      const X = i * 0.26
      for (let m = 0; m < 34; m++) {
        const z = mod(m * 0.55 - t * speed, 18.7) + 0.3
        const sc = f / z
        const sx = cx + X * sc
        const sy = cy + 1.2 * sc
        if (sy > H + 4 || sx < -4 || sx > W + 4) continue
        B.add(sx, sy, clamp(0.0016 * sc, 0.3, 1.1), Math.min(0.55, 1.4 / z))
      }
    }
  },
}

/* ── 3. ring: one arc in perfect order, the rest dissolving ── */
export const ring = {
  init(W) {
    const r = rng(11)
    const rows = W < 700 ? 14 : 20
    const per = W < 700 ? 120 : 170
    const pts = []
    for (let j = 0; j < rows; j++)
      for (let i = 0; i < per; i++)
        pts.push({ th: (i / per) * TAU + (j % 2) * (Math.PI / per), k: j / (rows - 1), rx: r() - 0.5, ry: r() - 0.5, c: r() })
    return { pts }
  },
  draw(B, s, t, W, H, p) {
    const mobile = W < 700
    const cx = mobile ? W * 0.5 : W * 0.66
    const cy = H * 0.5
    const R = Math.min(W * (mobile ? 0.34 : 0.3), H * 0.36)
    const thick = R * 0.3
    const rot = t * 0.12
    const center = Math.PI * 0.8 // ordered arc sits bottom-left

    for (const q of s.pts) {
      const a = mod(q.th + rot, TAU)
      let dist = Math.abs(a - center)
      if (dist > Math.PI) dist = TAU - dist
      const d = smooth(Math.PI * 0.28, Math.PI * 0.85, dist)
      if (q.c < d * 0.35) continue
      const rr = R + (q.k - 0.5) * thick * (1 - 0.45 * d)
      const wob = Math.sin(t * 0.8 + q.c * TAU) * d * 6
      const x = cx + Math.cos(a) * rr + q.rx * d * R * 0.55 + wob
      const y = cy + Math.sin(a) * rr + q.ry * d * R * 0.55 - d * d * R * 0.1
      const o = repel(x, y, p, 120, 30)
      B.add(o.x, o.y, (mobile ? 1.0 : 1.35) * (1 - 0.55 * d), 0.95 - 0.55 * d * q.c)
    }
  },
}

/* ── 5. text made of dust: particles spring into letterforms ── */
export function particleText(text) {
  return {
    init(W, H) {
      const off = document.createElement('canvas')
      off.width = Math.max(1, Math.floor(W))
      off.height = Math.max(1, Math.floor(H))
      const c = off.getContext('2d')
      const size = Math.min(H * 0.6, (W * 1.65) / text.length)
      c.font = `500 ${size}px Inter, system-ui, sans-serif`
      c.textAlign = 'center'
      c.textBaseline = 'middle'
      c.fillStyle = '#fff'
      c.letterSpacing = `${-size * 0.05}px`
      c.fillText(text, off.width / 2, off.height / 2)
      const data = c.getImageData(0, 0, off.width, off.height).data
      const step = W < 700 ? 3 : 4
      const r = rng(5)
      const pts = []
      for (let y = 0; y < off.height; y += step)
        for (let x = 0; x < off.width; x += step)
          if (data[(y * off.width + x) * 4 + 3] > 140)
            pts.push({ tx: x, ty: y, x: r() * W, y: r() * H, vx: 0, vy: 0, c: r() })
      return { pts, step }
    },
    draw(B, s, t, W, H, p) {
      const R = 90
      const size = s.step * 0.34
      for (const q of s.pts) {
        let ax = (q.tx - q.x) * 0.03
        let ay = (q.ty - q.y) * 0.03
        if (p.k > 0.01) {
          const dx = q.x - p.x
          const dy = q.y - p.y
          const d2 = dx * dx + dy * dy
          if (d2 < R * R) {
            const d = Math.sqrt(d2) || 1
            const f = (1 - d / R) * 6 * p.k
            ax += (dx / d) * f
            ay += (dy / d) * f
          }
        }
        q.vx = (q.vx + ax) * 0.84
        q.vy = (q.vy + ay) * 0.84
        q.x += q.vx
        q.y += q.vy
        const shimmer = 0.6 + 0.4 * Math.sin(t * 1.6 + q.c * TAU + q.tx * 0.01)
        B.add(q.x, q.y, size, shimmer)
      }
    },
  }
}

/* ── 4. halftone market: columns of dots under a drifting price line ── */
export const market = {
  init() {
    return {}
  },
  draw(B, s, t, W, H, p) {
    const step = W < 700 ? 8 : 10
    const cols = Math.ceil(W / step) + 1
    const rows = Math.ceil(H / step)
    for (let i = 0; i < cols; i++) {
      const x = i * step
      const u = x + t * 38
      let h =
        0.5 +
        0.16 * Math.sin(u * 0.0042) +
        0.08 * Math.sin(u * 0.0131 + 1.7) +
        0.035 * Math.sin(u * 0.037 + 0.4) +
        0.015 * Math.sin(u * 0.11)
      if (p.k > 0.01) {
        const dx = x - p.x
        h += 0.12 * p.k * Math.exp(-(dx * dx) / (2 * 70 * 70))
      }
      const top = H * (1 - h)
      for (let j = 0; j < rows; j++) {
        const y = H - j * step - step / 2
        if (y < top) break
        const depth = (y - top) / (H - top + 1)
        const r = step * 0.34 * (1 - depth) ** 1.8
        B.add(x, y, r, 0.85 - depth * 0.55)
      }
      B.add(x, top - step * 0.9, 0.9, 0.85) // the price line itself
    }
  },
}
