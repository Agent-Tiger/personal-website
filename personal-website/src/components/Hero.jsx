import { useEffect, useState } from 'react'
import { quote, status } from '../data'
import CodeName from './CodeName'

function Clock() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const i = setInterval(() => setNow(new Date()), 10000)
    return () => clearInterval(i)
  }, [])
  const time = now.toLocaleTimeString('en-US', { timeZone: 'America/Chicago', hour12: false, hour: '2-digit', minute: '2-digit' }).replace(/^24/, '00')
  return <span className="clock">{time} · austin, tx</span>
}

export default function Hero({ onOpenPalette }) {
  return (
    <header className="hero" id="top" data-scene="ribbon">
      <div className="hero-inner">
        <div className="hero-meta">
          <Clock />
          <span className="status"><span className="status-dot" />{status}</span>
        </div>
        <CodeName text="hamza usman" />
        <div className="hero-body">
          <p className="hero-sub">business + finance + code @ ut austin</p>
          <blockquote className="quote">{quote}</blockquote>
          <button className="prompt-btn" onClick={onOpenPalette}>
            <span className="prompt">$</span>
            <span className="prompt-btn-text">type a command</span>
            <span className="cursor" />
          </button>
        </div>
      </div>
    </header>
  )
}
