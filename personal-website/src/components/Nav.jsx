import { useEffect, useState } from 'react'
import { sections } from '../data'
import Scramble from './Scramble'

/* Sticky tabs. The open tab is the last section whose top has passed the middle
   of the screen, so none is skipped however fast the page moves. */
export default function Nav() {
  const [active, setActive] = useState('')

  useEffect(() => {
    let tops = []
    const pick = () => {
      const y = window.scrollY + window.innerHeight * 0.5
      let id = ''
      for (const s of tops) if (s.top <= y) id = s.id
      setActive(id)
    }
    const measure = () => {
      tops = sections.map((s) => ({ id: s.id, top: document.getElementById(s.id).getBoundingClientRect().top + window.scrollY }))
      pick()
    }
    const ro = new ResizeObserver(measure)
    ro.observe(document.body)
    window.addEventListener('scroll', pick, { passive: true })
    return () => { ro.disconnect(); window.removeEventListener('scroll', pick) }
  }, [])

  // on phones the tabs scroll sideways, so keep the open one in view
  useEffect(() => {
    const tab = document.querySelector('.nav-tab.active')
    const row = tab?.parentElement
    if (row && row.scrollWidth > row.clientWidth) row.scrollTo({ left: tab.offsetLeft - row.clientWidth / 2 + tab.offsetWidth / 2, behavior: 'smooth' })
  }, [active])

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
