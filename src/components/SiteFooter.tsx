import cv from '../data/cv.json'
import { cvPdfUrl, profilePhoto } from '../lib/assets'

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="site-footer-brand">
          <img src={profilePhoto} alt="" className="site-footer-photo" />
          <div>
            <div className="site-footer-name">{cv.personalInfo.name}</div>
            <div className="site-footer-role">{cv.personalInfo.title}</div>
          </div>
        </div>

        <div className="site-footer-column">
          <h3>Skills</h3>
          <p>{cv.skills.dataWarehousing.join(' · ')}</p>
          <p>{cv.skills.cloudDevops.join(' · ')}</p>
        </div>

        <div className="site-footer-column">
          <h3>Education</h3>
          {cv.education.map((entry) => (
            <p key={entry.degree}>
              {entry.degree} · {entry.institution} · {entry.year}
            </p>
          ))}
        </div>

        <div className="site-footer-column">
          <h3>Languages</h3>
          {cv.languages.map((language) => (
            <p key={language}>{language}</p>
          ))}
          <div className="site-footer-links">
            <a href={cv.personalInfo.contact.linkedin} target="_blank" rel="noopener noreferrer">
              <i className="fa-brands fa-square-linkedin" aria-hidden="true" />
              <span className="visually-hidden">LinkedIn profile</span>
            </a>
            <a href={cv.personalInfo.contact.github} target="_blank" rel="noopener noreferrer">
              <i className="fa-brands fa-github" aria-hidden="true" />
              <span className="visually-hidden">GitHub profile</span>
            </a>
            <a href={cvPdfUrl}>Download CV</a>
          </div>
        </div>
      </div>
      <div className="site-footer-legal">
        Built with React, TypeScript and Vite. Deployed on GitHub Pages. © {new Date().getFullYear()} Carlos Gomez
      </div>
    </footer>
  )
}
