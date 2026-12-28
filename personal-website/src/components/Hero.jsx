import { useEffect, useState } from 'react'
import { quote, whoami, status } from '../data'
import { useTypewriter } from '../hooks/useTypewriter'
import { ribbon } from '../art/scenes'
import DotArt from './DotArt'

const LINES = [quote, ...whoami]
const NAME = [...'hamza usman.']

function Clock() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const i = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(i)
  }, [])
  const time = now.toLocaleTimeString('en-US', {
    timeZone: 'America/Chicago', hour12: false,
    hour: '2-digit', minute: '2-digit', second: '2-digit',
  }).replace(/^24/, '00')
  return <span className="clock">{time} cst · austin, tx</span>
}

export default function Hero({ onOpenPalette }) {
  const { typed, lineIndex, isDone, skip } = useTypewriter(LINES)
  const [q, ...rest] = typed

  return (
    <header className="hero" id="top">
      <DotArt scene={ribbon} className="hero-art" />
      <div className="hero-inner">
      <div className="hero-meta">
        <Clock />
        <span className="status"><span className="status-dot" />{status}</span>
      </div>

      <h1 className="hero-name" aria-label="hamza usman">
        {NAME.map((ch, i) => (
          <span key={i} className="ch-mask" aria-hidden="true">
            <span className={`ch ${ch === '.' ? 'hero-name-accent' : ''}`} style={{ animationDelay: `${120 + i * 45}ms` }}>
              {ch === ' ' ? ' ' : ch}
            </span>
          </span>
        ))}
      </h1>
      <p className="hero-sub">business + finance + code @ ut austin</p>

      <div className="hero-body" aria-label={LINES.join(' ')}>
        <blockquote className="quote" aria-hidden="true">
          {q}
          {lineIndex === 0 && <span className="cursor" />}
        </blockquote>

        {rest.length > 0 && (
          <div className="whoami" aria-hidden="true">
            <div className="whoami-cmd"><span className="prompt">$</span> whoami</div>
            {rest.map((l, i) => (
              <div key={i} className="whoami-line">
                {l}
                {!isDone && i === rest.length - 1 && <span className="cursor" />}
              </div>
            ))}
          </div>
        )}

        {isDone ? (
          <button className="prompt-btn" onClick={onOpenPalette}>
            <span className="prompt">$</span>
            <span className="prompt-btn-text">type a command</span>
            <span className="cursor" />
            <kbd>/</kbd>
          </button>
        ) : (
          <button className="skip-hint" onClick={skip}>press enter to skip</button>
        )}
      </div>
      </div>
      <a href="#about" className="scroll-cue" aria-label="scroll down"><span /></a>
    </header>
  )
}
