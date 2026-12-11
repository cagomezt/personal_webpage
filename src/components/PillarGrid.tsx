import { Link } from 'react-router-dom'

interface Pillar {
  title: string
  text: string
  target: string
}

interface PillarGridProps {
  pillars: Pillar[]
}

export default function PillarGrid({ pillars }: PillarGridProps) {
  return (
    <div className="pillar-grid">
      {pillars.map((pillar) => (
        <Link className="pillar" key={pillar.title} to={pillar.target}>
          <h3 className="pillar-title">{pillar.title}</h3>
          <p className="pillar-text">{pillar.text}</p>
          <span className="pillar-more">
            See the work <i className="fa-solid fa-arrow-right" aria-hidden="true" />
          </span>
        </Link>
      ))}
    </div>
  )
}
