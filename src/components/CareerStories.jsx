const cards = [
  { img: '/profile_rahul.png', name: 'Rahul Sharma', from: 'Fresher', to: 'Data Analyst', lpa: '₹ 7.2 LPA', city: 'Bengaluru', id: 1 },
  { img: '/profile_priya.png', name: 'Priya Nair', from: 'Fresher', to: 'Full Stack Dev', lpa: '₹ 6.8 LPA', city: 'Hyderabad', id: 2 },
  { img: '/profile_arjun.png', name: 'Arjun Kumar', from: 'Fresher', to: 'Java Developer', lpa: '₹ 8.0 LPA', city: 'Pune', id: 3 },
  { img: '/profile_sneha.png', name: 'Sneha Reddy', from: 'Fresher', to: 'Backend Dev', lpa: '₹ 7.5 LPA', city: 'Bengaluru', id: 4 },
  { img: '/profile_vikram.png', name: 'Vikram Singh', from: 'Fresher', to: 'Cloud Engineer', lpa: '₹ 6.5 LPA', city: 'Chennai', id: 5 },
]

const stats = [
  {
    num: '5000+', lbl: 'Placements',
    icon: <svg width="32" height="28" viewBox="0 0 32 28" fill="none"><circle cx="10" cy="9" r="5" stroke="#F97316" strokeWidth="2"/><circle cx="22" cy="9" r="5" stroke="#F97316" strokeWidth="2"/><path d="M1 27c0-5 4-9 9-9s9 4 9 9" stroke="#F97316" strokeWidth="2" strokeLinecap="round"/><path d="M22 18c4 0 9 4 9 9" stroke="#F97316" strokeWidth="2" strokeLinecap="round"/></svg>
  },
  {
    num: '300+', lbl: 'Hiring Partners',
    icon: <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="2" y="4" width="24" height="20" rx="3" stroke="#F97316" strokeWidth="2"/><path d="M8 4V2M20 4V2M2 12h24" stroke="#F97316" strokeWidth="2" strokeLinecap="round"/><path d="M8 18h4M16 18h4" stroke="#F97316" strokeWidth="1.5" strokeLinecap="round"/></svg>
  },
  {
    num: '92%', lbl: 'Learner Satisfaction',
    icon: <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><path d="M14 2l3 8h9l-7 5 3 8-8-6-8 6 3-8L2 10h9z" stroke="#F97316" strokeWidth="2" strokeLinejoin="round"/></svg>
  },
  {
    num: '68%', lbl: 'Average Salary Growth',
    icon: <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><path d="M4 22L12 12l6 5 8-13" stroke="#F97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M20 4h4v4" stroke="#F97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
  },
]

const TCSLogo = () => (
  <div className="tcs-logo">
    <span className="tcs-text">tcs</span>
    <div className="tcs-right">
      <span className="tcs-small">TATA</span>
      <span className="tcs-small">CONSULTANCY</span>
      <span className="tcs-small">SERVICES</span>
    </div>
  </div>
)

const Arrow = () => (
  <svg width="20" height="12" viewBox="0 0 20 12" fill="none">
    <path d="M1 6h16M13 1l5 5-5 5" stroke="#F97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

export default function CareerStories() {
  return (
    <section className="career-section" id="career-stories">
      <div className="career-header">
        <h2 className="career-main-heading">Transform Your Career with Industry-Ready Programs</h2>
        <p className="career-sub1">Join 5,000+ learners who successfully transitioned into high-growth careers with SkyllX.</p>
        <p className="career-sub2">Learn from experts, work on real projects, and get placement support that helps you land your dream role.</p>
      </div>

      <div className="career-divider-row">
        <span className="career-divider-line" />
        <span className="career-divider-label"><span className="career-divider-orange">CAREER SUCCESS</span> STORIES</span>
        <span className="career-divider-line" />
      </div>

      <div className="career-cards-row">
        {cards.map(c => (
          <div className="career-card" key={c.id} id={`ccard-${c.id}`}>
            <div className="career-card-top">
              <TCSLogo />
              <div className="career-avatar-wrap">
                <img src={c.img} alt={c.name} className="career-avatar"/>
              </div>
            </div>
            <div className="career-path-row">
              <span className="path-tag path-tag-grey">{c.from}</span>
              <Arrow />
              <span className="path-tag path-tag-orange">{c.to}</span>
            </div>
            <p className="career-card-name">{c.name}</p>
            <p className="career-card-meta">{c.lpa} &bull; {c.city}</p>
            <a href="#enroll" className="career-view-btn" id={`career-btn-${c.id}`}>View Success Story</a>
          </div>
        ))}
      </div>

      <div className="career-stats-row">
        {stats.map(s => (
          <div className="career-stat-item" key={s.lbl}>
            {s.icon}
            <div>
              <span className="career-stat-num">{s.num}</span>
              <span className="career-stat-lbl">{s.lbl}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="career-cta-banner">
        <span className="career-cta-text">Ready to Become Our Next Success Story?</span>
        <div className="career-cta-buttons">
          <a href="#enroll" className="career-cta-filled" id="career-cta-explore">Explore Programs</a>
          <a href="#enroll" className="career-cta-outline" id="career-cta-expert">Talk To Career Expert</a>
        </div>
      </div>
    </section>
  )
}
