import { useEffect, useState } from 'react'
import { sections } from '../data'
import Scramble from './Scramble'

/* Sticky terminal-tab nav; highlights the section in view. */
export default function Nav() {
  const [active, setActive] = useState('')

  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <nav className="nav" aria-label="sections">
      <div className="nav-inner">
        {sections.map((s) => (
          <a key={s.id} href={`#${s.id}`} className={`nav-tab ${active === s.id ? 'active' : ''}`}>
            <Scramble text={s.label} hover />
          </a>
        ))}
      </div>
    </nav>
  )
}
