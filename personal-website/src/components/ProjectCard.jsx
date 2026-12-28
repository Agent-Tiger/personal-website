import { useState } from 'react'

/* One project per row. Click the name for details. */
export default function ProjectCard({ p }) {
  const [open, setOpen] = useState(false)
  const more = p.details.length > 0

  return (
    <article className="row">
      {more
        ? <button className="row-name" onClick={() => setOpen((o) => !o)} aria-expanded={open}>{p.name}<i aria-hidden="true">{open ? '−' : '+'}</i></button>
        : <span className="row-name">{p.name}</span>}
      <span className="row-side">{p.year}</span>
      <p className="row-text">{p.blurb}</p>
      {open && (
        <div className="row-more">
          <ul>{p.details.map((d) => <li key={d}>{d}</li>)}</ul>
          <p>{p.stack.join(', ')}</p>
        </div>
      )}
      {p.href && <a className="row-link" href={p.href} target="_blank" rel="noopener noreferrer">{p.cta || 'open'} ↗</a>}
    </article>
  )
}
