import { useState } from 'react'

const faqs = [
  {
    id: 'faq-1',
    q: 'What is the duration of the program?',
    a: (
      <>
        <p>This is a <strong>full-time 6-month program</strong> if done on weekdays &amp; around <strong>9 months</strong> if done on weekends.</p>
        <p>You will have more than <strong>300+ hours of learning</strong> which will help you excel in the analytical domain through our comprehensive data science and analytics program</p>
        <p>Please connect with your <strong>career counsellor</strong> to check the exact scheduled date and time.</p>
      </>
    ),
  },
  {
    id: 'faq-2',
    q: 'What is the learning methodology for this course, and how is it unique?',
    a: (
      <>
        <p>Our methodology blends <strong>live instructor-led sessions</strong>, hands-on coding labs, and real-world project work so you learn by building, not just watching.</p>
        <p>Each module includes <strong>guided assignments</strong>, peer reviews, and mentor feedback to reinforce concepts and track your progress.</p>
        <p>What makes it unique is our focus on <strong>industry-ready skills</strong> — you work on production-style projects that mirror what top tech companies expect from new hires.</p>
      </>
    ),
  },
  {
    id: 'faq-3',
    q: 'What study material will be provided to me for the program?',
    a: (
      <>
        <p>You will receive <strong>comprehensive learning resources</strong> including lecture notes, coding exercises, reference guides, and recorded session replays.</p>
        <p>All materials are accessible through our <strong>learning portal</strong> and remain available to you throughout the program and for a period after completion.</p>
        <p>Additional resources such as <strong>cheat sheets, project templates</strong>, and interview prep guides are also included at no extra cost.</p>
      </>
    ),
  },
  {
    id: 'faq-4',
    q: 'What is Project Bootcamp and how will these sessions be conducted?',
    a: (
      <>
        <p><strong>Project Bootcamp</strong> is an intensive phase where you apply everything you have learned to build end-to-end, industry-grade projects under mentor supervision.</p>
        <p>Sessions are conducted in <strong>small groups</strong> with live code reviews, architecture discussions, and weekly milestone check-ins.</p>
        <p>By the end of bootcamp, you will have <strong>portfolio-ready projects</strong> that demonstrate your skills to recruiters and hiring managers.</p>
      </>
    ),
  },
  {
    id: 'faq-5',
    q: 'What if I miss a class?',
    a: (
      <>
        <p>Every live session is <strong>recorded and uploaded</strong> to the learning portal within 24 hours, so you can catch up at your own pace.</p>
        <p>You can also attend <strong>doubt-clearing sessions</strong> or reach out to your mentor for help on topics you missed.</p>
        <p>For extended absences, please inform your <strong>career counsellor</strong> so we can help you stay on track with a personalised catch-up plan.</p>
      </>
    ),
  },
]

export default function FAQ() {
  const [open, setOpen] = useState('faq-1')

  const toggle = (id) => setOpen(prev => (prev === id ? null : id))

  return (
    <section className="faq-section" id="faq">
      <div className="faq-inner">
        <div className="faq-header">
          <h2 className="faq-heading">Frequently Asked Questions</h2>
          <span className="faq-heading-line" />
        </div>

        <div className="faq-list">
          {faqs.map(f => (
            <div className={`faq-item${open === f.id ? ' open' : ''}`} key={f.id} id={f.id}>
              <button className="faq-question" onClick={() => toggle(f.id)} id={`faq-btn-${f.id}`}>
                <span>{f.q}</span>
                <span className="faq-toggle-icon" aria-hidden="true">
                  {open === f.id ? '−' : '+'}
                </span>
              </button>
              <div className="faq-answer">
                <div className="faq-answer-inner">{f.a}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
