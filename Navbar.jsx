import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import logo from '../assets/laarish-logo.png'
import './Navbar.css'

const navLinks = [
  { label: 'For Parents', to: '/parents' },
  { label: 'For Schools', to: '/schools' },
  { label: 'Vision Discovery', to: '/vision-discovery' },
  { label: 'About', to: '/about' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setOpen(false) }, [location])

  return (
    <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      <div className="navbar__inner container">
        {/* Logo */}
        <Link to="/" className="navbar__logo">
          <img
            src={logo}
            alt="Laarish – Experiential Toys"
            className="navbar__logo-img"
            onError={e => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
          />
          <span className="navbar__logo-fallback">
            <span className="navbar__logo-icon">🌱</span>
            <span className="navbar__logo-text">Laarish</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="navbar__links">
          {navLinks.map(l => (
            <Link
              key={l.to}
              to={l.to}
              className={`navbar__link${location.pathname === l.to ? ' navbar__link--active' : ''}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="navbar__ctas">
          <a href="https://shop.laarish.com" target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
            🛒 Buy a Kit
          </a>
          <a href="https://superteacher.laarish.com" target="_blank" rel="noopener noreferrer" className="btn btn-teal btn-sm">
            🎓 Super Teacher
          </a>
        </div>

        {/* Hamburger */}
        <button className="navbar__hamburger" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          <span className={`hamburger-line${open ? ' open' : ''}`} />
          <span className={`hamburger-line${open ? ' open' : ''}`} />
          <span className={`hamburger-line${open ? ' open' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="navbar__mobile">
          {navLinks.map(l => (
            <Link key={l.to} to={l.to} className="navbar__mobile-link">{l.label}</Link>
          ))}
          <Link to="/contact" className="navbar__mobile-link">Contact</Link>
          <div className="navbar__mobile-ctas">
            <a href="https://shop.laarish.com" target="_blank" rel="noopener noreferrer" className="btn btn-primary">🛒 Buy a Kit</a>
            <a href="https://superteacher.laarish.com" target="_blank" rel="noopener noreferrer" className="btn btn-teal">🎓 Super Teacher</a>
          </div>
        </div>
      )}
    </header>
  )
}
