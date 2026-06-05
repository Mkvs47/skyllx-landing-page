import { useState } from 'react'

export default function Hero() {
  const [mode, setMode] = useState('online')
  const [submitted, setSubmitted] = useState(false)
  const [name, setName] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const n = e.target['full-name'].value.trim()
    if (!n) return
    setName(n)
    setSubmitted(true)
  }

  return (
    <section className="hero" id="hero">
      <div className="hero-inner">
        {/* Left Content */}
        <div className="hero-left">
          <div className="hero-badge">
            <span className="badge-dot" />
            NEXT BATCH STARTING SOON
          </div>

          <h1 className="hero-heading">Become a Java Full Stack Developer in 24 Weeks.</h1>

          <p className="hero-subtext">
            Industry-focused programs designed to make you job-ready. Hands-on learning, real-world projects and 100% placement support.
          </p>

          {/* Stats Cards */}
          <div className="hero-stats">
            <div className="stat-card">
              <div className="stat-icon-bg">
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                  <circle cx="11" cy="7" r="3.5" stroke="#23265B" strokeWidth="1.8"/>
                  <path d="M4 19c0-3.866 3.134-7 7-7h0c3.866 0 7 3.134 7 7" stroke="#23265B" strokeWidth="1.8" strokeLinecap="round"/>
                  <path d="M8.5 5.5L11 4l2.5 1.5-2.5 1.5-2.5-1.5z" fill="#23265B"/>
                </svg>
              </div>
              <span className="stat-label">Mentored by<br/>Industry Experts</span>
            </div>
            <div className="stat-card">
              <div className="stat-icon-bg">
                <svg width="22" height="18" viewBox="0 0 22 18" fill="none">
                  <rect x="1" y="3" width="13" height="12" rx="2" stroke="#23265B" strokeWidth="1.8"/>
                  <path d="M14 7.5l6-3.5v10l-6-3.5V7.5z" stroke="#23265B" strokeWidth="1.8" strokeLinejoin="round"/>
                </svg>
              </div>
              <span className="stat-label">Live &amp; Interactive<br/>Sessions</span>
            </div>
            <div className="stat-card">
              <div className="stat-icon-bg">
                <svg width="22" height="20" viewBox="0 0 22 20" fill="none">
                  <rect x="1" y="1" width="20" height="14" rx="2" stroke="#23265B" strokeWidth="1.8"/>
                  <path d="M7 19h8M11 15v4" stroke="#23265B" strokeWidth="1.8" strokeLinecap="round"/>
                  <path d="M5 8l3 3 4-5" stroke="#23265B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <span className="stat-label">Practical Projects<br/>&amp; Assignments</span>
            </div>
            <div className="stat-card">
              <div className="stat-icon-bg">
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                  <circle cx="11" cy="11" r="9" stroke="#23265B" strokeWidth="1.8"/>
                  <circle cx="11" cy="11" r="5.5" stroke="#23265B" strokeWidth="1.8"/>
                  <circle cx="11" cy="11" r="2" fill="#23265B"/>
                  <path d="M11 2V5M11 17v3M2 11h3M17 11h3" stroke="#23265B" strokeWidth="1.8" strokeLinecap="round"/>
                </svg>
              </div>
              <span className="stat-label">100% Placement<br/>Assistance</span>
            </div>
          </div>

          {/* Tags */}
          <div className="hero-tags">
            <div className="hero-tag">
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><circle cx="5" cy="5" r="4" stroke="#FD9222" strokeWidth="1"/><circle cx="5" cy="5" r="2" fill="#FD9222"/></svg>
              <span>Online &amp; Offline Batches</span>
            </div>
            <div className="hero-tag">
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><circle cx="5" cy="5" r="4" stroke="#FD9222" strokeWidth="1"/><circle cx="5" cy="5" r="2" fill="#FD9222"/></svg>
              <span>Career Support &amp; Placement Assistance</span>
            </div>
          </div>

          {/* Social proof */}
          <div className="hero-social">
            <div className="avatar-group">
              {[
                { l: 'A', g: 'linear-gradient(135deg,#667eea,#764ba2)' },
                { l: 'B', g: 'linear-gradient(135deg,#f093fb,#f5576c)' },
                { l: 'C', g: 'linear-gradient(135deg,#4facfe,#00f2fe)' },
                { l: 'D', g: 'linear-gradient(135deg,#43e97b,#38f9d7)' },
              ].map(a => (
                <div key={a.l} className="avatar" style={{ background: a.g }}>{a.l}</div>
              ))}
            </div>
            <span className="social-text">Join 5000+ aspiring developers transforming their careers</span>
          </div>
        </div>

        {/* Right: Form Card */}
        <div className="hero-form-card" id="enroll">
          <div className="form-header">
            <div className="form-icon-bg">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="16" rx="2" stroke="#EA580C" strokeWidth="2"/><path d="M8 2V6M16 2V6M3 10H21" stroke="#EA580C" strokeWidth="2" strokeLinecap="round"/><path d="M8 14H16M8 18H12" stroke="#EA580C" strokeWidth="1.5" strokeLinecap="round"/></svg>
            </div>
            <div>
              <h2 className="form-title">Book Your Free<br/>Career Counselling</h2>
              <p className="form-subtitle">Get personalized guidance for your tech career</p>
            </div>
          </div>

          {submitted ? (
            <div className="form-success">
              <div className="success-icon-emoji">🎉</div>
              <h3>You're In!</h3>
              <p>Thank you, <strong>{name}</strong>! Our career counsellor will call you within 24 hours.</p>
            </div>
          ) : (
            <form className="enrollment-form" id="enrollment-form" onSubmit={handleSubmit}>
              <div className="form-field">
                <div className="field-icon">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="5" r="3" stroke="#94A3B8" strokeWidth="1.33"/><path d="M2 14c0-3.314 2.686-6 6-6s6 2.686 6 6" stroke="#94A3B8" strokeWidth="1.33" strokeLinecap="round"/></svg>
                </div>
                <input type="text" id="full-name" name="full-name" placeholder="Full Name" required />
              </div>
              <div className="form-field">
                <div className="field-icon">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="1" y="3" width="14" height="10" rx="2" stroke="#94A3B8" strokeWidth="1.33"/><path d="M1 6l7 4 7-4" stroke="#94A3B8" strokeWidth="1.33"/></svg>
                </div>
                <input type="email" id="email-address" placeholder="Email Address" required />
              </div>
              <div className="form-field">
                <div className="field-icon">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="1" y="1" width="14" height="14" rx="2" stroke="#94A3B8" strokeWidth="1.33"/><path d="M5 8h6M5 11h4" stroke="#94A3B8" strokeWidth="1.33" strokeLinecap="round"/></svg>
                </div>
                <input type="tel" id="phone-number" placeholder="Phone Number" required />
              </div>

              <div className="learning-mode">
                <label
                  className={`mode-option${mode === 'online' ? ' active' : ''}`}
                  onClick={() => setMode('online')}
                >
                  <span className={`mode-radio${mode === 'online' ? ' active' : ''}`} />
                  <span>Online</span>
                </label>
                <label
                  className={`mode-option${mode === 'offline' ? ' active' : ''}`}
                  onClick={() => setMode('offline')}
                >
                  <span className={`mode-radio${mode === 'offline' ? ' active' : ''}`} />
                  <span>Offline</span>
                </label>
              </div>

              <button type="submit" className="form-submit-btn" id="submit-form-btn">
                Book Free Career Call
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="white" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </button>

              <div className="form-privacy">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M6 1L2 3v3c0 2.5 1.6 4.5 4 5.5C8.4 10.5 10 8.5 10 6V3L6 1Z" stroke="#808080" strokeWidth="1" strokeLinejoin="round"/></svg>
                <span>Your data is secure. No spam.</span>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
