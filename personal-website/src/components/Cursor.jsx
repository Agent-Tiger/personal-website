import { useEffect, useRef } from 'react'

/* Soft ring that trails the mouse and swells over links. Mouse devices only. */
export default function Cursor() {
  const ref = useRef(null)

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const el = ref.current
    if (!fine || reduce || !el) return
    let x = -100, y = -100, tx = -100, ty = -100, raf = 0

    const move = (e) => {
      tx = e.clientX
      ty = e.clientY
      el.classList.add('on')
      const hot = e.target.closest?.('a, button, input, .tag, .project')
      el.classList.toggle('hot', !!hot)
    }
    const leave = () => el.classList.remove('on')
    const down = () => el.classList.add('down')
    const up = () => el.classList.remove('down')
    const loop = () => {
      x += (tx - x) * 0.18
      y += (ty - y) * 0.18
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [])

  return <div ref={ref} className="cursor-ring" aria-hidden="true"><span /></div>
}
