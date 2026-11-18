import { spotlight } from '../spotlight'

export default function ExperienceList({ items, live = false }) {
  return (
    <ul className="exp-list">
      {items.map((it, i) => (
        <li
          key={it.role + it.place}
          className="experience-item"
          style={{ '--i': i }}
          onPointerMove={spotlight}
        >
          <span className={`experience-dot ${live ? 'live' : ''}`} />
          <span className="experience-role">{it.role}</span>
          <span className="experience-place">@ {it.place}</span>
          <span className="experience-date">{it.date}</span>
        </li>
      ))}
    </ul>
  )
}
