import { useState } from 'react'
import { pitches } from '../data'

const FILTERS = ['all', 'long', 'short']

export default function PitchTable() {
  const [filter, setFilter] = useState('all')
  // featured pitches first; each group keeps the newest-first order of data.js
  const rows = pitches
    .filter((p) => filter === 'all' || p.side === filter)
    .sort((a, b) => Boolean(b.featured) - Boolean(a.featured))
  const longs = pitches.filter((p) => p.side === 'long').length

  return (
    <div className="pitches">
      <div className="pitch-toolbar">
        <span className="muted small">
          {pitches.length} pitches · {longs} long / {pitches.length - longs} short · oct 2025 – jul 2026
        </span>
        <div className="seg" role="tablist" aria-label="filter pitches">
          {FILTERS.map((f) => (
            <button
              key={f}
              role="tab"
              aria-selected={filter === f}
              className={`seg-btn ${filter === f ? 'on' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="pitch-table" role="table" aria-label="stock pitches">
        <div className="pitch-row pitch-header" role="row">
          <span role="columnheader">ticker</span>
          <span role="columnheader">side</span>
          <span role="columnheader">venue</span>
          <span role="columnheader">date</span>
          <span role="columnheader" className="r">target</span>
        </div>
        {rows.map((p) => (
          <div className={`pitch-row ${p.featured ? 'hl' : ''} ${p.file ? 'linked' : ''}`} role="row" key={p.ticker}>
            <span role="cell" className="pitch-ticker">
              {p.file ? (
                <a className="pitch-link" href={p.file} target="_blank" rel="noopener noreferrer" aria-label={`open ${p.name} pitch (pdf)`}>
                  <b>{p.ticker}</b>
                  <span className="pdf-tag">pdf ↗</span>
                </a>
              ) : (
                <b>{p.ticker}</b>
              )}
              <span className="pitch-name">{p.name}</span>
            </span>
            <span role="cell">
              <span className={`side side-${p.side}`}>{p.side === 'long' ? '▲ long' : '▼ short'}</span>
            </span>
            <span role="cell" className="pitch-venue">
              {p.venue}
              {(p.badge || p.featured) && <span className="badge">★ {p.badge ?? 'featured'}</span>}
            </span>
            <span role="cell" className="pitch-date">{p.date}</span>
            <span role="cell" className="pitch-target r">{p.target}</span>
            <span role="cell" className="pitch-thesis">{p.thesis}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
