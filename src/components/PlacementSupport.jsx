const checkIcon = (
  <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
    <path d="M1 5l3.5 3.5L11 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

const items = ['Resume Building','Mock Interviews','Aptitude & Coding Test','Group Discussion','Technical Presentations','Communication & Body Language Training']

export default function PlacementSupport() {
  return (
    <section className="placement-section" id="placement">
      <div className="placement-inner">
        <div className="placement-left">
          <span className="placement-label">Our Promise</span>
          <h2 className="placement-heading">100% Placement Support</h2>
          <p className="placement-subtext">We are committed to your success. Our dedicated placement team works with you at every step to help you land your dream job.</p>
          <ul className="placement-list">
            {items.map(item => (
              <li key={item}>
                <span className="check-circle">{checkIcon}</span>
                {item}
              </li>
            ))}
          </ul>
          <a href="#enroll" className="placement-btn" id="placement-know-more-btn">Know More</a>
        </div>
        <div className="placement-right">
          <img src="/placement_office.png" alt="Students working at computers in a professional office" className="placement-img"/>
        </div>
      </div>
    </section>
  )
}
