import { pitches } from '../data'

/* Endless tape of every pitch, like a market ticker. */
export default function Ticker() {
  const items = pitches.map((p) => (
    <span className="tick" key={p.ticker}>
      <b>{p.ticker}</b>
      <span className={`side-${p.side}`}>{p.side === 'long' ? '▲' : '▼'}</span>
      <span className="tick-pt">{p.target}</span>
    </span>
  ))
  return (
    <a href="#pitches" className="ticker" aria-label="stock pitches ticker, jump to pitches">
      <div className="ticker-track" aria-hidden="true">
        <div className="ticker-run">{items}</div>
        <div className="ticker-run">{items}</div>
      </div>
    </a>
  )
}
