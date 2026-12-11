import cv from '../data/cv.json'
import { cvDocxUrl, cvPdfUrl } from '../lib/assets'

const skillGroups = [
  { label: 'Languages', items: cv.skills.languages },
  { label: 'Data and warehousing', items: cv.skills.dataWarehousing },
  { label: 'Machine learning and forecasting', items: cv.skills.machineLearning },
  { label: 'Cloud and DevOps', items: cv.skills.cloudDevops },
  { label: 'Orchestration', items: cv.skills.orchestration },
  { label: 'BI and integrations', items: cv.skills.bi },
  { label: 'Practices', items: cv.skills.practices },
]

export default function ResumePage() {
  return (
    <div className="section">
      <header className="resume-header">
        <div>
          <h1 className="resume-name">{cv.personalInfo.name}</h1>
          <p className="resume-role">{cv.personalInfo.title}</p>
          <p className="resume-meta">
            {cv.personalInfo.location} · {cv.personalInfo.workAuthorization}
          </p>
        </div>
        <div className="resume-downloads">
          <a className="button button-primary" href={cvPdfUrl}>
            PDF
          </a>
          <a className="button button-secondary" href={cvDocxUrl}>
            Word
          </a>
        </div>
      </header>

      <section className="resume-block">
        <h2 className="section-title">Summary</h2>
        <p className="resume-summary">{cv.personalInfo.summary}</p>
      </section>

      <section className="resume-block">
        <h2 className="section-title">Technical skills</h2>
        <div className="skill-groups">
          {skillGroups.map((group) => (
            <div className="skill-group" key={group.label}>
              <h3>{group.label}</h3>
              <p>{group.items.join(' · ')}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="resume-block">
        <h2 className="section-title">Professional experience</h2>
        <ul className="role-list" role="list">
          {cv.experience.map((role) => (
            <li key={`${role.company}-${role.period}`}>
              <article className="role">
                <h3 className="role-title">{role.title}</h3>
                <p className="role-meta">
                  {role.company} · {role.period} · {role.location}
                </p>
                <p className="role-summary">{role.summary}</p>
                <ul className="role-achievements">
                  {role.achievements.map((achievement) => (
                    <li key={achievement}>{achievement}</li>
                  ))}
                </ul>
                <p className="role-tech">{role.tech.join(' · ')}</p>
              </article>
            </li>
          ))}
        </ul>
      </section>

      <section className="resume-block">
        <h2 className="section-title">Education</h2>
        <ul className="education-list">
          {cv.education.map((entry) => (
            <li key={entry.degree}>
              <strong>{entry.degree}</strong> · {entry.institution} · {entry.year}
            </li>
          ))}
        </ul>
      </section>

      <section className="resume-block">
        <h2 className="section-title">Languages</h2>
        <ul className="language-list">
          {cv.languages.map((language) => (
            <li key={language}>{language}</li>
          ))}
        </ul>
      </section>
    </div>
  )
}
