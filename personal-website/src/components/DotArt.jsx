import { useEffect, useRef } from 'react'
import { makeBatcher } from '../art/scenes'

/* Canvas that renders a dot scene. Animates only while on screen,
   eases toward the cursor, and draws one still frame for reduced motion. */
export default function DotArt({ scene, className = '', color = '#ececec' }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const B = makeBatcher(10)
    const pointer = { x: 0, y: 0, tx: 0, ty: 0, k: 0, on: false }
    const start = performance.now() - 6000
    let W = 0, H = 0, state = null, raf = 0, visible = false

    const frame = (t) => {
      pointer.x += (pointer.tx - pointer.x) * 0.12
      pointer.y += (pointer.ty - pointer.y) * 0.12
      pointer.k += ((pointer.on ? 1 : 0) - pointer.k) * 0.06
      ctx.clearRect(0, 0, W, H)
      B.reset()
      scene.draw(B, state, t, W, H, pointer)
      B.flush(ctx, color)
    }
    const loop = (now) => {
      frame((now - start) / 1000)
      raf = requestAnimationFrame(loop)
    }
    const resize = () => {
      const r = canvas.getBoundingClientRect()
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      W = r.width
      H = r.height
      canvas.width = Math.round(W * dpr)
      canvas.height = Math.round(H * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      state = scene.init(W, H)
      if (reduce || !visible) frame(reduce ? 9 : (performance.now() - start) / 1000)
    }

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    let alive = true
    document.fonts?.ready.then(() => { if (alive && state) resize() })
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (reduce) return
      cancelAnimationFrame(raf)
      if (visible) raf = requestAnimationFrame(loop)
    })
    io.observe(canvas)

    const move = (e) => {
      const r = canvas.getBoundingClientRect()
      pointer.tx = e.clientX - r.left
      pointer.ty = e.clientY - r.top
      if (!pointer.on && pointer.k < 0.01) { pointer.x = pointer.tx; pointer.y = pointer.ty }
      pointer.on = pointer.ty > -40 && pointer.ty < H + 40
    }
    const off = (e) => { if (e.type === 'pointerleave' || e.pointerType !== 'mouse') pointer.on = false }
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerup', off)
    document.documentElement.addEventListener('pointerleave', off)

    return () => {
      alive = false
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', off)
      document.documentElement.removeEventListener('pointerleave', off)
    }
  }, [scene, color])

  return <canvas ref={ref} className={`dot-art ${className}`} aria-hidden="true" />
}
