const videoCards = [
  { img: '/arjun_reddy.png', name: 'Arjun Reddy', company: 'TCS', lpa: '4.5 LPA', dur: '2:45', id: 'arjun' },
  { img: '/neha_gupta.png', name: 'Neha Gupta', company: 'Infosys', lpa: '6.8 LPA', dur: '2:30', id: 'neha' },
  { img: '/karthik_babu.png', name: 'Karthik Babu', company: 'Accenture', lpa: '7.2 LPA', dur: '3:02', id: 'karthik' },
  { img: '/swathi_r.png', name: 'Swathi R.', company: 'Capgemini', lpa: '5.6 LPA', dur: '2:18', id: 'swathi' },
]

const reviews = [
  { color: '#4285F4', text: '"Excellent trainers and great placement support. Highly recommended for freshers looking', author: 'Abhishek K.', id: 1 },
  { color: '#EA4335', text: '"Mock interviews and projects are really helpful. I got placed in Infosys right after completing the...', author: 'Priyanka S.', id: 2 },
  { color: '#34A853', text: '"Best Full-Stack training in Bangalore. Doubt support is top notch! The mentors genuinely care', author: 'Vivek M.', id: 3 },
]

export default function SuccessSection() {
  return (
    <section className="success-section" id="reviews">
      <div className="success-top">
        <div className="success-top-inner">
          <div className="success-text">
            <h2 className="success-heading">Real Stories. <span className="success-heading-orange">Real Success.</span></h2>
            <p className="success-subtext">Watch how SkyllX students achieved their dream jobs through dedication and our guided learning paths.</p>
          </div>
          <a href="#enroll" className="success-watch-btn" id="watch-success-btn">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><polygon points="5,3 13,8 5,13" fill="white"/></svg>
            Watch Success Videos
          </a>
        </div>

        <div className="success-cards-row">
          {videoCards.map(c => (
            <div className="success-card" key={c.id} id={`success-card-${c.id}`}>
              <div className="success-card-img-wrap">
                <img src={c.img} alt={`${c.name} – Placed at ${c.company}`} className="success-card-img"/>
                <span className="video-duration">{c.dur}</span>
              </div>
              <div className="success-card-info">
                <div className="success-card-name-row">
                  <span className="success-card-name">{c.name}</span>
                  <span className="success-lpa-badge">{c.lpa}</span>
                </div>
                <span className="success-card-company">Placed at {c.company}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="success-bottom">
        <div className="rating-block">
          <p className="rating-label">Rated Excellent!</p>
          <div className="rating-score-row">
            <span className="rating-number">4.9</span>
            <span className="rating-out-of">/5</span>
          </div>
          <div className="rating-stars">★★★★<span className="star-half">★</span></div>
          <p className="rating-based">Based on 180+ reviews</p>
        </div>
        <div className="google-reviews-row">
          {reviews.map(r => (
            <div className="google-review-card" key={r.id} id={`greview-${r.id}`}>
              <div className="greview-header">
                <span className="g-logo" style={{ background: r.color }}>G</span>
                <div className="greview-stars">★★★★★</div>
              </div>
              <p className="greview-text">{r.text}</p>
              <span className="greview-author">- {r.author}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
