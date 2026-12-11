import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { cvPdfUrl, profilePhoto } from '../lib/assets'

const links = [
  { to: '/resume', label: 'Resume' },
  { to: '/impact', label: 'Impact' },
  { to: '/contact', label: 'Contact' },
]

function HeaderControls() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        type="button"
        className="site-nav-toggle"
        aria-expanded={open}
        aria-controls="site-nav"
        onClick={() => setOpen(!open)}
      >
        <i className="fa-solid fa-bars" aria-hidden="true" />
        <span className="visually-hidden">Menu</span>
      </button>

      <nav id="site-nav" className={`site-nav${open ? ' is-open' : ''}`} aria-label="Main">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) => `site-nav-link${isActive ? ' is-active' : ''}`}
          >
            {link.label}
          </NavLink>
        ))}
        <a className="site-nav-cta" href={cvPdfUrl}>
          Download CV
        </a>
      </nav>
    </>
  )
}

export default function SiteHeader() {
  const location = useLocation()

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link to="/" className="site-brand">
          <img src={profilePhoto} alt="" className="site-brand-photo" />
          <span className="site-brand-name">Carlos Gomez, MSc</span>
        </Link>

        <HeaderControls key={location.pathname} />
      </div>
    </header>
  )
}
