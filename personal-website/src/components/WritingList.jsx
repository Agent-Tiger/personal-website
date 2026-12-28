import { spotlight } from '../spotlight'

/* Posts on X, styled like the project cards. */
export default function WritingList({ items }) {
  return (
    <div className="projects">
      {items.map((w) => (
        <article className="project" key={w.href} onPointerMove={spotlight}>
          <div className="project-head">
            <span className="project-caret" aria-hidden="true">·</span>
            <span className="project-name">{w.title}</span>
            <span className="project-year" style={{ whiteSpace: 'nowrap' }}>{w.date}</span>
          </div>
          <p className="project-blurb">{w.blurb}</p>
          <div className="project-foot">
            <span className="chip">{w.kind}</span>
            <a className="project-link" href={w.href} target="_blank" rel="noopener noreferrer">
              read on x ↗
            </a>
          </div>
        </article>
      ))}
    </div>
  )
}
