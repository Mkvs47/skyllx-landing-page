const logos = [
  { label: 'amazon', cls: 'amazon' },
  { label: <><span style={{color:'#0044A4',fontWeight:700,fontSize:20}}>HCL</span><span style={{color:'#0076CE',fontWeight:700,fontSize:20}}>Tech</span></>, cls: 'hcl' },
  { label: 'TATA Consultancy', style: { color:'#003399', fontSize:16 } },
  { label: 'Capgemini', style: { color:'#003399', fontSize:18 } },
  { label: 'Wipro', style: { color:'#221E1F', fontSize:20 } },
  { label: 'infosys', style: { color:'#007CC3', fontSize:20 } },
  { label: 'TCS', style: { color:'#003399', letterSpacing:'2px', fontSize:18 } },
  { label: 'accenture', style: { color:'#A100FF', fontSize:18 } },
]

export default function StatsBar() {
  return (
    <section className="stats-bar" id="about">
      <div className="stats-bar-inner">
        <div className="stat-item">
          <div className="stat-item-icon">
            <svg width="37" height="30" viewBox="0 0 37 30" fill="none"><path d="M4 15h29M18.5 2L4 15l14.5 13M33 2L18.5 15 33 28" stroke="#FD9222" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
          <div className="stat-item-info">
            <span className="stat-number">5000+</span>
            <span className="stat-desc">Students Trained</span>
          </div>
        </div>
        <div className="stat-divider" />
        <div className="stat-item">
          <div className="stat-item-icon">
            <svg width="23" height="25" viewBox="0 0 23 25" fill="none"><circle cx="11.5" cy="12" r="9" stroke="#FD9222" strokeWidth="2.5"/><path d="M11.5 6v6l4 3" stroke="#FD9222" strokeWidth="2" strokeLinecap="round"/></svg>
          </div>
          <div className="stat-item-info">
            <span className="stat-number">90%</span>
            <span className="stat-desc">Placed / Got Placed</span>
          </div>
        </div>
        <div className="stat-divider" />
        <div className="stat-item">
          <div className="stat-item-icon">
            <svg width="16" height="24" viewBox="0 0 16 24" fill="none"><path d="M8 1v22M1 5l7-4 7 4v14l-7 4-7-4V5Z" stroke="#FD9222" strokeWidth="2" strokeLinejoin="round"/></svg>
          </div>
          <div className="stat-item-info">
            <span className="stat-number">15 LPA</span>
            <span className="stat-desc">Highest Package</span>
          </div>
        </div>
        <div className="stat-divider" />
        <div className="stat-item">
          <div className="stat-item-icon">
            <svg width="30" height="30" viewBox="0 0 30 30" fill="none"><rect x="2" y="2" width="26" height="26" rx="4" stroke="#FD9222" strokeWidth="2"/><path d="M9 9h12M9 15h8M9 21h5" stroke="#FD9222" strokeWidth="2" strokeLinecap="round"/></svg>
          </div>
          <div className="stat-item-info">
            <span className="stat-number">200+</span>
            <span className="stat-desc">Hiring Partners</span>
          </div>
        </div>
      </div>

      {/* Scrolling company logos */}
      <div className="company-logos">
        <div className="logos-track">
          {[...logos, ...logos].map((logo, i) => (
            <div className="logo-item" key={i}>
              <span className={`company-name${logo.cls ? ' ' + logo.cls : ''}`} style={logo.style || {}}>
                {logo.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
