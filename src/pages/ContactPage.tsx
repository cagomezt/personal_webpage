import DownloadButtons from '../components/DownloadButtons'
import cv from '../data/cv.json'

export default function ContactPage() {
  return (
    <div className="section">
      <h1 className="section-title">Get in touch</h1>
      <p className="section-lead">
        The fastest way to reach me is LinkedIn. I read messages there, and I answer job and
        contract enquiries.
      </p>

      <div className="contact-grid">
        <div className="contact-card">
          <h2>Professional platforms</h2>
          <div className="contact-actions">
            <a
              className="button button-primary"
              href={cv.personalInfo.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fa-brands fa-square-linkedin" aria-hidden="true" />
              <span className="visually-hidden">LinkedIn profile</span>
              <span aria-hidden="true">LinkedIn</span>
            </a>
            <a
              className="button button-secondary"
              href={cv.personalInfo.contact.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fa-brands fa-github" aria-hidden="true" />
              <span className="visually-hidden">GitHub profile</span>
              <span aria-hidden="true">GitHub</span>
            </a>
          </div>
        </div>

        <div className="contact-card">
          <h2>Based in</h2>
          <p>{cv.personalInfo.location}</p>
          <p>{cv.personalInfo.workAuthorization}</p>
          <p className="contact-note">
            Open to remote work across Canada, and to on-site roles in the Victoria area.
          </p>
        </div>

        <div className="contact-card">
          <h2>Take the CV with you</h2>
          <p className="contact-note">
            PDF for reading, Word for application forms, plain text for systems that only accept
            text.
          </p>
          <DownloadButtons />
        </div>
      </div>

      <section className="contact-about">
        <h2>About this site</h2>
        <p>
          Built with React, TypeScript, Vite and Bootstrap, deployed on GitHub Pages. Every figure
          on this site comes from the same verified source as the CV, so the page and the document
          cannot drift apart.
        </p>
      </section>
    </div>
  )
}
