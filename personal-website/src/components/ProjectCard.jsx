import { useState } from 'react'
import { spotlight } from '../spotlight'

export default function ProjectCard({ p }) {
  const [open, setOpen] = useState(false)
  const expandable = p.details.length > 0

  return (
    <article className={`project ${open ? 'open' : ''}`} onPointerMove={spotlight}>
      <button
        className="project-head"
        onClick={() => expandable && setOpen((o) => !o)}
        aria-expanded={expandable ? open : undefined}
        disabled={!expandable}
      >
        <span className="project-caret" aria-hidden="true">{expandable ? (open ? '▾' : '▸') : '·'}</span>
        <span className="project-name">{p.name}</span>
        <span className="project-kind">{p.kind}</span>
        <span className="project-year">{p.year}</span>
      </button>

      <p className="project-blurb">{p.blurb}</p>

      {expandable && (
        <div className="project-details" hidden={!open}>
          <ul>
            {p.details.map((d) => <li key={d}>{d}</li>)}
          </ul>
        </div>
      )}

      <div className="project-foot">
        <div className="chips">
          {p.stack.map((s) => <span key={s} className="chip">{s}</span>)}
        </div>
        {p.href ? (
          <a className="project-link" href={p.href} target="_blank" rel="noopener noreferrer">
            {p.cta || 'open'} ↗
          </a>
        ) : (
          <span className={`project-status s-${p.status.split(' ')[0]}`}>{p.status}</span>
        )}
      </div>
    </article>
  )
}
