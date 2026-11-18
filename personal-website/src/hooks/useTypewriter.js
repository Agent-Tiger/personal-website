import { useState, useEffect, useCallback } from 'react'

const TYPE_DELAY = 26
const LINE_PAUSE = 220

const reducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

/* Types an array of strings one character at a time. Enter skips. */
export function useTypewriter(lines) {
  const [lineIndex, setLineIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [skipped, setSkipped] = useState(reducedMotion)

  const isDone = skipped || lineIndex >= lines.length
  const skip = useCallback(() => setSkipped(true), [])

  useEffect(() => {
    if (isDone) return
    const h = (e) => {
      if (e.key === 'Enter' && e.target.tagName !== 'INPUT') skip()
    }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [isDone, skip])

  useEffect(() => {
    if (isDone) return
    const line = lines[lineIndex]
    const t = charIndex < line.length
      ? setTimeout(() => setCharIndex((c) => c + 1), TYPE_DELAY)
      : setTimeout(() => { setLineIndex((i) => i + 1); setCharIndex(0) }, LINE_PAUSE)
    return () => clearTimeout(t)
  }, [lineIndex, charIndex, isDone, lines])

  if (isDone) return { typed: lines, lineIndex: lines.length, isDone, skip }

  const typed = lines.slice(0, lineIndex)
  typed.push(lines[lineIndex].slice(0, charIndex))
  return { typed, lineIndex, isDone, skip }
}
