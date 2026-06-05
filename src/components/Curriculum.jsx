const modules = [
  {
    color: 'purple', title: 'Core Java',
    desc: 'Master Java Fundamentals. Dive deep into object-oriented programming, data structures, and algorithms.',
    icon: <svg width="22" height="20" viewBox="0 0 22 20" fill="none"><rect x="1" y="1" width="20" height="14" rx="2" stroke="#4F46E5" strokeWidth="1.8"/><path d="M7 19h8M11 15v4" stroke="#4F46E5" strokeWidth="1.8" strokeLinecap="round"/><path d="M5 5h4M5 9h3" stroke="#4F46E5" strokeWidth="1.5" strokeLinecap="round"/></svg>
  },
  {
    color: 'orange', title: 'Spring Boot',
    desc: 'Build Robust Backend APIs. Learn to create scalable, secure, and production-ready applications.',
    icon: <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><circle cx="11" cy="11" r="4" stroke="#F97316" strokeWidth="1.8"/><path d="M11 1v3M11 18v3M1 11h3M18 11h3M3.22 3.22l2.12 2.12M16.66 16.66l2.12 2.12M3.22 18.78l2.12-2.12M16.66 5.34l2.12-2.12" stroke="#F97316" strokeWidth="1.8" strokeLinecap="round"/></svg>
  },
  {
    color: 'purple', title: 'Microservices',
    desc: 'Design Scalable Microservices. Understand distributed systems, service discovery, and inter-service communication.',
    icon: <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><circle cx="11" cy="11" r="3" fill="#4F46E5"/><path d="M11 2v3M11 17v3M2 11h3M17 11h3M4.22 4.22l2.12 2.12M15.66 15.66l2.12 2.12M4.22 17.78l2.12-2.12M15.66 6.34l2.12-2.12" stroke="#4F46E5" strokeWidth="1.8" strokeLinecap="round"/></svg>
  },
  {
    color: 'orange', title: 'React',
    desc: 'Build Modern Frontend Apps. Create interactive, responsive, and state-driven user interfaces.',
    icon: <svg width="22" height="20" viewBox="0 0 22 20" fill="none"><rect x="1" y="1" width="20" height="14" rx="2" stroke="#F97316" strokeWidth="1.8"/><path d="M7 19h8M11 15v4" stroke="#F97316" strokeWidth="1.8" strokeLinecap="round"/><circle cx="11" cy="8" r="2.5" stroke="#F97316" strokeWidth="1.5"/></svg>
  },
  {
    color: 'purple', title: 'SQL & DB',
    desc: 'Work with Databases. Master complex queries, database design, and optimization techniques.',
    icon: <svg width="20" height="22" viewBox="0 0 20 22" fill="none"><ellipse cx="10" cy="5" rx="8" ry="3.5" stroke="#4F46E5" strokeWidth="1.8"/><path d="M2 5v6c0 1.933 3.582 3.5 8 3.5s8-1.567 8-3.5V5" stroke="#4F46E5" strokeWidth="1.8"/><path d="M2 11v6c0 1.933 3.582 3.5 8 3.5s8-1.567 8-3.5v-6" stroke="#4F46E5" strokeWidth="1.8"/></svg>
  },
  {
    color: 'orange', title: 'AWS Basics',
    desc: 'Deploy and Scale Applications. Learn essential cloud services for hosting, storage, and deployment pipelines.',
    icon: <svg width="24" height="18" viewBox="0 0 24 18" fill="none"><path d="M6 14H4a3 3 0 010-6 3 3 0 015.83-1A4 4 0 1118 10h1a2 2 0 010 4h-2" stroke="#F97316" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M12 10v7M9 14l3 3 3-3" stroke="#F97316" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
  },
]

export default function Curriculum() {
  return (
    <section className="curriculum-section" id="curriculum-detail">
      <div className="section-header">
        <h2 className="section-heading">What You'll Learn</h2>
        <p className="section-subtext">A comprehensive curriculum designed to take you from fundamentals to<br/>advanced system design.</p>
      </div>
      <div className="curriculum-grid">
        {modules.map(m => (
          <div className="curriculum-module" key={m.title}>
            <div className={`topic-icon-bg topic-${m.color}`}>{m.icon}</div>
            <h3 className="topic-title">{m.title}</h3>
            <p className="topic-desc">{m.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
