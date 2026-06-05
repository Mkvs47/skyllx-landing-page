export default function Certification() {
  return (
    <section className="cert-section" id="certification">

      {/* Top badge */}
      <div className="cert-badge-wrap">
        <span className="cert-badge">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M7 1.5l1.4 3.4 3.6.3-2.7 2.3.8 3.5L7 9.4 3.9 11l.8-3.5L2 5.2l3.6-.3L7 1.5z" fill="#23265B"/>
          </svg>
          OFFICIAL CREDENTIAL
        </span>
      </div>

      {/* Heading */}
      <div className="cert-header">
        <h2 className="cert-heading">Get Industry-Recognized Certification</h2>
        <p className="cert-subtext">
          Showcase your skills with a certificate that is valued by top tech companies worldwide.<br/>
          Validate your expertise and accelerate your career.
        </p>
      </div>

      {/* Two-column body */}
      <div className="cert-body">

        {/* LEFT: Certificate document */}
        <div className="cert-doc-wrap">
          <div className="cert-doc">
            {/* Certificate header */}
            <div className="cert-doc-header">
              <div className="cert-doc-logo">
                <svg width="22" height="22" viewBox="0 0 40 40" fill="none">
                  <polygon points="20,7 38,16 20,25 2,16" fill="#23265B"/>
                  <path d="M8 19.5v8c0 2.5 5.4 5.5 12 5.5s12-3 12-5.5v-8L20 27 8 19.5z" fill="#23265B"/>
                  <circle cx="38" cy="29" r="2.2" fill="#F7931E"/>
                </svg>
                <div>
                  <span className="cert-brand-name">SkyllX</span>
                  <span className="cert-company-full">SkyllX Technologies Private Limited</span>
                  <span className="cert-company-addr">80/1A, 7th Cross Road, BTM 2nd Stage, Bangalore – 560076</span>
                </div>
              </div>
              <div className="cert-registered">
                <span className="cert-reg-label">Registered with</span>
                <div className="cert-reg-logos">
                  <span className="cert-reg-pill">#startupindia</span>
                  <span className="cert-reg-pill cert-reg-msme">MSME</span>
                </div>
              </div>
            </div>
            <div className="cert-doc-divider" />

            {/* Title */}
            <p className="cert-doc-title">INTERNSHIP COMPLETION LETTER</p>

            {/* Body */}
            <p className="cert-doc-dear">Dear Anuradha H R,</p>
            <p className="cert-doc-body">
              This is to certify that you have successfully completed the Internship Program in Java Full Stack with AI at
              SkyllX Technologies Pvt. Ltd. from <strong>January 28<sup>th</sup>, 2026</strong>, to <strong>May 7<sup>th</sup>, 2026</strong>.
            </p>
            <p className="cert-doc-body">
              During this tenure, the candidate demonstrated commendable commitment, professionalism, and a strong
              learning attitude while actively participating in assigned tasks and projects. Their dedication, consistency, and
              ability to adapt to new challenges were noteworthy throughout the program.
            </p>
            <p className="cert-doc-body">
              The candidate has exhibited a high level of discipline and enthusiasm, reflecting a strong foundation for future
              professional growth.
            </p>
            <p className="cert-doc-body">
              We appreciate their efforts and contribution during the internship and wish them continued success in their
              academic and professional journey.
            </p>
            <p className="cert-doc-body">We appreciate their efforts and wish them success in their future endeavors.</p>
            <p className="cert-doc-body">Thanking you,</p>

            {/* Footer */}
            <div className="cert-doc-footer">
              <div>
                <div className="cert-doc-issue"><strong>Date of Issue: 08-05-2026</strong></div>
                <div className="cert-doc-issue"><strong>Place: Bengaluru</strong></div>
                <div className="cert-doc-sincerely">Sincerely,</div>
                {/* Signature */}
                <div className="cert-signature-wrap">
                  <div className="cert-seal">
                    <div className="cert-seal-inner">
                      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                        <circle cx="14" cy="14" r="12" stroke="#23265B" strokeWidth="1.5" strokeDasharray="3 2"/>
                        <circle cx="14" cy="14" r="7" stroke="#23265B" strokeWidth="1"/>
                        <path d="M10 14c1-3 7-5 8-2s-4 6-6 4" stroke="#F97316" strokeWidth="1.2" strokeLinecap="round"/>
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="cert-doc-signee">
                  <strong>Mr. Siddarameshwara Hiremath Co-</strong><br/>
                  Founder &amp; CEO<br/>
                  SkyllX Technologies Pvt. Ltd.
                </div>
              </div>
            </div>

            {/* Watermark */}
            <div className="cert-watermark">SkyllX</div>

            {/* Bottom orange decoration */}
            <div className="cert-bottom-deco">
              <div className="cert-deco-triangle cert-deco-t1" />
              <div className="cert-deco-triangle cert-deco-t2" />
              <div className="cert-deco-triangle cert-deco-t3" />
            </div>
          </div>
        </div>

        {/* RIGHT: Why our certificate matters */}
        <div className="cert-right">
          <h3 className="cert-right-heading">Why Our Certificate Matters</h3>

          <div className="cert-features">
            <div className="cert-feature-card">
              <div className="cert-feature-icon">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M3 18V6l7-4 7 4v12" stroke="#23265B" strokeWidth="1.6" strokeLinejoin="round"/>
                  <path d="M7 18v-6h6v6" stroke="#23265B" strokeWidth="1.6" strokeLinejoin="round"/>
                  <path d="M3 10h14" stroke="#23265B" strokeWidth="1.6"/>
                </svg>
              </div>
              <div>
                <p className="cert-feature-title">Industry Recognized</p>
                <p className="cert-feature-desc">Validated by leading tech organizations and hiring managers.</p>
              </div>
            </div>

            <div className="cert-feature-card">
              <div className="cert-feature-icon">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <circle cx="15" cy="5" r="2.5" stroke="#23265B" strokeWidth="1.5"/>
                  <circle cx="15" cy="15" r="2.5" stroke="#23265B" strokeWidth="1.5"/>
                  <circle cx="5" cy="10" r="2.5" stroke="#23265B" strokeWidth="1.5"/>
                  <path d="M7.5 10L12.5 5.5M7.5 10L12.5 14.5" stroke="#23265B" strokeWidth="1.3" strokeLinecap="round"/>
                </svg>
              </div>
              <div>
                <p className="cert-feature-title">Sharable Credential</p>
                <p className="cert-feature-desc">Easily add to your LinkedIn profile or resume with one click.</p>
              </div>
            </div>

            <div className="cert-feature-card">
              <div className="cert-feature-icon">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M10 2.5c-2.5 0-4.5 2-4.5 4.5 0 2.2 1.4 4.1 3.4 4.8-.4.8-.9 1.5-1.5 2.1-.6.6-1.3 1.1-2.1 1.5.8.1 1.6-.1 2.3-.5.7-.4 1.3-1 1.7-1.7.4.1.8.1 1.2.1 2.5 0 4.5-2 4.5-4.5S12.5 2.5 10 2.5z" stroke="#23265B" strokeWidth="1.4" strokeLinejoin="round"/>
                  <path d="M7.5 7c.3-.8 1-.3 1.2.2.2.5-.2 1.1-.8 1.1" stroke="#23265B" strokeWidth="1.2" strokeLinecap="round"/>
                  <path d="M10.5 7c.3-.8 1-.3 1.2.2.2.5-.2 1.1-.8 1.1" stroke="#23265B" strokeWidth="1.2" strokeLinecap="round"/>
                  <path d="M13.5 7c.3-.8 1-.3 1.2.2.2.5-.2 1.1-.8 1.1" stroke="#23265B" strokeWidth="1.2" strokeLinecap="round"/>
                </svg>
              </div>
              <div>
                <p className="cert-feature-title">Unique ID</p>
                <p className="cert-feature-desc">Every certificate comes with a cryptographically verifiable unique ID.</p>
              </div>
            </div>
          </div>

          <a href="#enroll" className="cert-cta-btn" id="view-sample-cert-btn">
            View Sample Certificate &rarr;
          </a>
        </div>
      </div>
    </section>
  )
}
