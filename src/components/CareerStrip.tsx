import cv from '../data/cv.json'

export default function CareerStrip() {
  return (
    <ol className="career-strip">
      {cv.experience.map((role) => (
        <li className="career-item" key={`${role.company}-${role.period}`}>
          <span className="career-period">{role.period}</span>
          <span className="career-title">{role.title}</span>
          <span className="career-company">{role.company}</span>
        </li>
      ))}
    </ol>
  )
}
