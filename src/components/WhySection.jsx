import { useState } from 'react'

export default function WhySection() {
  const [copied, setCopied] = useState(false)

  const copyCode = () => {
    const code = `public class Developer {\n  public Career build() {\n    List<String> stack =\n      List.of("Java", "Spring", "React");\n    SkyllX.master(stack);\n    return new Career("Hired");\n  }\n}`
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <section className="why-section" id="curriculum">
      <div className="why-inner">
        <div className="why-left">
          <div className="section-tag">
            <span className="tag-dot" />
            PRACTICAL LEARNING
          </div>
          <h2 className="why-heading">
            Experience<br/>
            <span className="why-heading-purple">Real-World Coding</span>
          </h2>
          <p className="why-subtext">
            We don't teach theory alone. You'll write production-grade<br/>code from day one and build real projects.
          </p>
          <div className="why-actions">
            <a href="#enroll" className="why-btn-primary" id="start-building-btn">Start Building Now →</a>
            <div className="why-btn-demo" id="watch-demo-btn">
              <div className="demo-play-circle">
                <svg width="12" height="14" viewBox="0 0 12 14" fill="none">
                  <path d="M1 1.5L11 7L1 12.5V1.5Z" fill="#7C3AED" stroke="#7C3AED" strokeWidth="1.2" strokeLinejoin="round"/>
                </svg>
              </div>
              <div className="demo-text">
                <span className="demo-label">Watch Demo</span>
                <span className="demo-sublabel">2 min overview</span>
              </div>
            </div>
          </div>
        </div>

        <div className="code-editor-wrap">
          <div className="code-editor">
            <div className="editor-header">
              <div className="editor-dots">
                <span className="dot red"/><span className="dot yellow"/><span className="dot green"/>
              </div>
              <span className="editor-filename">MyFirstApp.java</span>
              <div className="editor-header-right">
                <span className="editor-lang">Java ∨</span>
                <button className="editor-copy-btn" title="Copy code" onClick={copyCode}>
                  {copied
                    ? <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8l4 4 6-7" stroke="#22C55E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    : <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="5" y="5" width="9" height="9" rx="1.5" stroke="#94A3B8" strokeWidth="1.3"/><path d="M3 11V3a1 1 0 011-1h8" stroke="#94A3B8" strokeWidth="1.3" strokeLinecap="round"/></svg>
                  }
                </button>
              </div>
            </div>
            <div className="editor-body">
              {[
                [<><span className="code-keyword">public</span> <span className="code-keyword">class</span> <span className="code-class">Developer</span> <span className="code-punct">{'{'}</span></>],
                [<>&nbsp;&nbsp;<span className="code-keyword">public</span> <span className="code-class">Career</span> <span className="code-method">build</span><span className="code-punct">{'() {'}</span></>],
                [<>&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-class">List</span><span className="code-punct">&lt;</span><span className="code-class">String</span><span className="code-punct">&gt;</span> <span className="code-var">stack</span> <span className="code-punct">=</span></>],
                [<>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-class">List</span><span className="code-punct">.</span><span className="code-method">of</span><span className="code-punct">(</span><span className="code-string">"Java"</span><span className="code-punct">,</span> <span className="code-string">"Spring"</span><span className="code-punct">,</span> <span className="code-string">"React"</span><span className="code-punct">);</span></>],
                [<>&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-class">SkyllX</span><span className="code-punct">.</span><span className="code-method">master</span><span className="code-punct">(</span><span className="code-var">stack</span><span className="code-punct">);</span></>],
                [<>&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-keyword">return</span> <span className="code-keyword">new</span> <span className="code-class">Career</span><span className="code-punct">(</span><span className="code-string">"Hired"</span><span className="code-punct">);</span></>],
                [<>&nbsp;&nbsp;<span className="code-punct">{'}'}</span></>],
                [<><span className="code-punct">{'}'}</span></>],
              ].map((content, i) => (
                <div className="editor-line" key={i}>
                  <span className="ln">{i + 1}</span>{content[0]}
                </div>
              ))}
              <div className="editor-line empty"><span className="ln">9</span></div>
            </div>
            <div className="editor-footer">
              <div className="editor-status">
                <span className="status-dot" />
                <span>Compiled successfully</span>
              </div>
              <span className="editor-info">0.42s</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
