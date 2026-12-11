import cv from '../data/cv.json'
import { cvPdfUrl } from '../lib/assets'
import ProofStat from './ProofStat'

const stats = [
  { value: '55%', label: 'Snowflake compute run-rate cut' },
  { value: '$84K/yr', label: 'annualized run-rate removed' },
  { value: '4,138', label: 'automated tests, from zero' },
  { value: '20x', label: 'faster on the slowest nightlies' },
]

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-inner">
        <p className="hero-chip">
          {cv.personalInfo.location} · {cv.personalInfo.workAuthorization}
        </p>
        <h1 className="hero-name">{cv.personalInfo.name}</h1>
        <p className="hero-headline">Senior data engineer who owns the platform</p>
        <p className="hero-role">{cv.personalInfo.title}</p>
        <p className="hero-summary">{cv.personalInfo.summary}</p>

        <div className="hero-actions">
          <a className="button button-primary" href={cvPdfUrl}>
            Download CV
          </a>
          <a className="button button-secondary" href="#career">
            See the career
          </a>
          <a
            className="hero-icon-link"
            href={cv.personalInfo.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fa-brands fa-square-linkedin" aria-hidden="true" />
            <span className="visually-hidden">LinkedIn profile</span>
          </a>
          <a
            className="hero-icon-link"
            href={cv.personalInfo.contact.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fa-brands fa-github" aria-hidden="true" />
            <span className="visually-hidden">GitHub profile</span>
          </a>
        </div>

        <ul className="hero-stats" role="list">
          {stats.map((stat) => (
            <ProofStat key={stat.value} value={stat.value} label={stat.label} />
          ))}
        </ul>
      </div>
    </section>
  )
}
