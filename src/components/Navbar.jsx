import { useState, useEffect } from 'react'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className={`navbar${scrolled ? ' scrolled' : ''}`} id="navbar">
      <div className="navbar-inner">
        {/* Logo */}
        <div className="logo-container">
          <svg className="logo-icon" width="40" height="40" viewBox="0 0 40 40" fill="none">
            <polygon points="20,7 38,16 20,25 2,16" fill="#23265B"/>
            <path d="M8 19.5v8c0 2.5 5.4 5.5 12 5.5s12-3 12-5.5v-8L20 27 8 19.5z" fill="#23265B"/>
            <line x1="38" y1="16" x2="38" y2="27" stroke="#23265B" strokeWidth="2.2" strokeLinecap="round"/>
            <circle cx="38" cy="29" r="2.2" fill="#F7931E"/>
          </svg>
          <span className="logo-text">Skyll<span className="logo-x">X</span></span>
        </div>

        {/* Nav Links */}
        <nav className={`nav-links${menuOpen ? ' open' : ''}`} id="nav-links">
          <a href="#about" className="nav-link" onClick={closeMenu}>
            <span>About This Program</span>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M3 4.5L6 7.5L9 4.5" stroke="#334155" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </a>
          <a href="#curriculum" className="nav-link" onClick={closeMenu}>Curriculum</a>
          <a href="#reviews" className="nav-link" onClick={closeMenu}>Reviews</a>
          <a href="#faq" className="nav-link" onClick={closeMenu}>FAQ</a>
          <a href="#enroll" className="nav-btn" id="nav-cta-btn" onClick={closeMenu}>Book Free Career Call</a>
        </nav>

        {/* Hamburger */}
        <button
          className="hamburger"
          id="hamburger"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen(v => !v)}
        >
          <span style={menuOpen ? { transform: 'rotate(45deg) translate(5px,5px)' } : {}} />
          <span style={menuOpen ? { opacity: 0 } : {}} />
          <span style={menuOpen ? { transform: 'rotate(-45deg) translate(5px,-5px)' } : {}} />
        </button>
      </div>
    </header>
  )
}
