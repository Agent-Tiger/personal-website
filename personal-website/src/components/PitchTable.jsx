import { pitches } from '../data'

const TEAM = ['FISV', 'AGYS', 'QVCGA'] // pitched with a team, always say so

export default function PitchTable() {
  return (
    <div className="rows">
      {pitches.map((p) => {
        const Row = p.file ? 'a' : 'div'
        const link = p.file ? { href: p.file, target: '_blank', rel: 'noopener noreferrer', 'aria-label': `${p.name} pitch, pdf` } : {}
        return (
          <Row className="row" key={p.ticker} {...link}>
            <span className="row-name">{p.name}</span>
            <span className="row-side">
              {TEAM.includes(p.ticker) && <span className="row-team">team pitch</span>}
              <span className={`side-${p.side}`}>{p.side}</span> {p.target}
            </span>
            <span className="row-text">{p.thesis}</span>
          </Row>
        )
      })}
    </div>
  )
}
