/* Posts on X. The whole row is the link. */
export default function WritingList({ items }) {
  return (
    <div className="rows">
      {items.map((w) => (
        <a className="row" key={w.href} href={w.href} target="_blank" rel="noopener noreferrer">
          <span className="row-name">{w.title}</span>
          <span className="row-side">{w.date}</span>
          <span className="row-text">{w.blurb}</span>
        </a>
      ))}
    </div>
  )
}
