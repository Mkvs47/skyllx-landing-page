const PhoneIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M3.5 2h2.2l1.1 2.7-1.4 1.1a7.5 7.5 0 0 0 3.1 3.1l1.1-1.4L12.3 9v2.2a1 1 0 0 1-1.1 1A11.5 11.5 0 0 1 2.5 3.6 1 1 0 0 1 3.5 2z" stroke="#F59E0B" strokeWidth="1.4" strokeLinejoin="round"/>
  </svg>
)

const EmailIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <rect x="2" y="3.5" width="12" height="9" rx="1.5" stroke="#F59E0B" strokeWidth="1.4"/>
    <path d="M2.5 4.5L8 9l5.5-4.5" stroke="#F59E0B" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

const LocationIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M8 14s4.5-3.2 4.5-7A4.5 4.5 0 1 0 3.5 7C3.5 10.8 8 14 8 14z" stroke="#F59E0B" strokeWidth="1.4" strokeLinejoin="round"/>
    <circle cx="8" cy="7" r="1.5" fill="#F59E0B"/>
  </svg>
)

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-col footer-brand">
          <h3 className="footer-heading">SkyllX</h3>
          <p className="footer-desc">
            SkyllX is an industry-focused edtech platform committed to building skills, confidence and careers.
          </p>
        </div>

        <div className="footer-col">
          <h3 className="footer-heading">Courses</h3>
          <ul className="footer-list">
            <li><a href="#courses">Data Science &amp; AI</a></li>
            <li><a href="#courses">Full Stack Development</a></li>
            <li><a href="#courses">Cloud Computing</a></li>
            <li><a href="#courses">Cyber Security</a></li>
            <li><a href="#courses">View All Courses</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3 className="footer-heading">Quick Links</h3>
          <ul className="footer-list">
            <li><a href="#about">About Us</a></li>
            <li><a href="#placements">Placements</a></li>
            <li><a href="#career-stories">Success Stories</a></li>
            <li><a href="#resources">Resources</a></li>
            <li><a href="#contact">Contact Us</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3 className="footer-heading">Contact Us</h3>
          <ul className="footer-contact-list">
            <li>
              <PhoneIcon />
              <a href="tel:+919876543210">+91 98765 43210</a>
            </li>
            <li>
              <EmailIcon />
              <a href="mailto:hello@skyllx.com">hello@skyllx.com</a>
            </li>
            <li>
              <LocationIcon />
              <span>Bangalore, India</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <span className="footer-copy">© 2024 SkyllX. All rights reserved.</span>
        <div className="footer-legal">
          <a href="#privacy">Privacy Policy</a>
          <span className="footer-legal-sep">|</span>
          <a href="#terms">Terms &amp; Conditions</a>
        </div>
      </div>
    </footer>
  )
}
