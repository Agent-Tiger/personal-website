import { useCallback, useEffect, useRef, useState } from 'react'

const CHARS = '!<>-_/[]{}=+*^?#01abcdefghijklmnopqrstuvwxyz'
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* Text that "decodes" from random glyphs, left to right.
   Plays when `run` turns true, and again on hover if `hover`. */
export default function Scramble({ text, run = false, hover = false, className = '' }) {
  const [out, setOut] = useState(text)
  const raf = useRef(0)

  const play = useCallback(() => {
    if (reduced()) return
    cancelAnimationFrame(raf.current)
    const start = performance.now()
    const dur = 420 + text.length * 22
    const tick = (now) => {
      const p = (now - start) / dur
      if (p >= 1) { setOut(text); return }
      let s = ''
      for (let i = 0; i < text.length; i++) {
        const ch = text[i]
        s += ch === ' ' || p > (i / text.length) * 0.7 + 0.3
          ? ch
          : CHARS[(Math.random() * CHARS.length) | 0]
      }
      setOut(s)
      raf.current = requestAnimationFrame(tick)
    }
    raf.current = requestAnimationFrame(tick)
  }, [text])

  useEffect(() => {
    if (run) play()
  }, [run, play])

  useEffect(() => () => cancelAnimationFrame(raf.current), [])

  return (
    <span className={className} onMouseEnter={hover ? play : undefined} aria-label={text}>
      <span aria-hidden="true">{out}</span>
    </span>
  )
}
