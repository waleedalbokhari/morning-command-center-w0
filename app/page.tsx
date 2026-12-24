import { CopyPrompt } from '@/components/copy-prompt'

const prompt = `Create a daily morning digest for me at 5 AM. Use only my connected services and verified public information. Organize each topic in its own clearly labeled section. Separate confirmed facts from uncertainty, include source links where available, and flag blockers or anything that needs my attention. If information is unavailable, say so rather than guessing. Keep the digest concise, useful, and privacy-conscious.`

const workflow = [
  {
    number: '01',
    title: 'Sources',
    text: 'Connected services provide relevant context; verified public information fills in what is useful and available.',
  },
  {
    number: '02',
    title: 'Instructions',
    text: 'A standing prompt sets the 5 AM cadence, clear topic boundaries, source standards, and a rule to flag blockers.',
  },
  {
    number: '03',
    title: 'Delivery',
    text: 'One structured daily digest arrives ready to scan, with distinct sections and uncertainty made visible.',
  },
]

export default function Page() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Morning Command Center home">
          <span className="wordmark-mark" aria-hidden="true">M</span>
          <span>Waleed Albokhari<span className="wordmark-dot">.</span></span>
        </a>
        <nav className="header-nav" aria-label="Main navigation">
          <a className="header-link header-prompt-link" href="#prompt">Example prompt</a>
          <a className="header-link" href="https://app.joinhandshake.com/ai-showcase/projects/4002430" target="_blank" rel="noreferrer">
            View project <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </header>

      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> A personal AI workflow · Daily at 5 AM</p>
          <h1 id="hero-title">A quieter way<br />to start the day<span className="title-period">.</span></h1>
          <p className="hero-description">Morning Command Center is a scheduled ChatGPT digest that brings the day&apos;s relevant updates into one clear, structured briefing.</p>
          <div className="hero-actions">
            <a className="button-primary" href="https://app.joinhandshake.com/ai-showcase/projects/4002430" target="_blank" rel="noreferrer">
              Explore the project <span aria-hidden="true">↗</span>
            </a>
            <a className="text-link" href="#workflow">See how it works <span aria-hidden="true">↓</span></a>
          </div>
          <div className="hero-byline"><span className="byline-rule" /> Built by Waleed Albokhari</div>
        </div>

        <div className="report-wrap" aria-label="Illustrative example of a morning digest">
          <div className="report-topline"><span>THE DAILY BRIEF</span><span>ILLUSTRATIVE EXAMPLE</span></div>
          <article className="report-card">
            <div className="report-heading">
              <div><p className="report-kicker">MONDAY · SAMPLE ONLY</p><h2>Good morning.</h2></div>
              <span className="report-time">5:00<br />AM</span>
            </div>
            <div className="report-rule" />
            <section className="report-section">
              <div className="report-label"><span className="report-icon">01</span><h3>Today&apos;s focus</h3></div>
              <p>Review the priorities you have already marked for today. No calendar is connected in this example.</p>
            </section>
            <section className="report-section">
              <div className="report-label"><span className="report-icon">02</span><h3>Worth a look</h3></div>
              <p>A verified public update could appear here, with its source linked for a quick check.</p>
            </section>
            <section className="report-section report-note">
              <div className="report-label"><span className="note-mark" aria-hidden="true">!</span><h3>Blocker</h3></div>
              <p>No connected source for this topic. Nothing has been inferred or filled in.</p>
            </section>
            <div className="report-footer"><span>Clear sources. Clear next steps.</span><span>↗</span></div>
          </article>
          <p className="report-caption">A format preview only — not a real digest or connected account data.</p>
        </div>
      </section>

      <section className="intro-band" aria-label="Project principle">
        <p>Less checking.<br /><span>More intention.</span></p>
        <p className="intro-detail">A repeatable morning ritual, designed to make information easier to act on — without pretending to know what it cannot verify.</p>
      </section>

      <section className="content-section problem-section" id="problem" aria-labelledby="problem-title">
        <div className="section-marker"><span>THE CHALLENGE</span><span>01 / 04</span></div>
        <div className="section-content">
          <h2 id="problem-title">Too many places<br />to look. Too little<br /><em>room to think.</em></h2>
          <div className="section-copy">
            <p>Starting the day can mean checking multiple services, re-reading updates, and sorting signal from noise before the real work begins.</p>
            <p>The goal was a simple, repeatable briefing: one scheduled check-in, a predictable structure, and enough context to decide what deserves attention.</p>
          </div>
        </div>
      </section>

      <section className="workflow-section" id="workflow" aria-labelledby="workflow-title">
        <div className="section-marker"><span>THE WORKFLOW</span><span>02 / 04</span></div>
        <div className="workflow-main">
          <div className="workflow-heading"><h2 id="workflow-title">From scattered<br />to <em>considered.</em></h2><p>Three parts make the habit dependable.</p></div>
          <div className="workflow-list">
            {workflow.map((item) => (
              <article className="workflow-item" key={item.number}>
                <span className="workflow-number">{item.number}</span>
                <div><h3>{item.title}</h3><p>{item.text}</p></div>
                <span className="workflow-arrow" aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="outcomes-section" id="outcomes" aria-labelledby="outcomes-title">
        <div className="section-marker section-marker-light"><span>WHAT CHANGES</span><span>03 / 04</span></div>
        <div className="outcomes-grid">
          <h2 id="outcomes-title">A little more<br /><em>headspace.</em></h2>
          <div className="outcome-item"><span className="outcome-dash" /><h3>Less manual checking</h3><p>Fewer separate stops to gather the basics of the morning.</p></div>
          <div className="outcome-item"><span className="outcome-dash" /><h3>A repeatable rhythm</h3><p>The same clear format makes each day easier to scan and compare.</p></div>
          <div className="outcome-item"><span className="outcome-dash" /><h3>Privacy by intention</h3><p>Use connected services selectively. Keep uncertainty visible and avoid unnecessary personal detail.</p></div>
        </div>
      </section>

      <section className="next-section" id="next" aria-labelledby="next-title">
        <div className="section-marker"><span>WHAT&apos;S NEXT</span><span>04 / 04</span></div>
        <div className="next-content">
          <div className="next-copy"><h2 id="next-title">Useful context,<br />when it <em>matters.</em></h2><p>Next, the briefing could bring together calendar priorities and a local weather outlook — with each item sourced, scoped, and easy to skip when it isn&apos;t relevant.</p></div>
          <div className="next-ideas"><div><span>01</span><p>Calendar priorities</p><span className="idea-note">See what needs a place in the day</span></div><div><span>02</span><p>Weather outlook</p><span className="idea-note">A small detail for a better plan</span></div></div>
        </div>
      </section>

      <section className="prompt-section" id="prompt" aria-labelledby="prompt-title">
        <div className="prompt-heading"><p className="eyebrow">A starting point</p><h2 id="prompt-title">The instruction<br />behind the ritual.</h2></div>
        <div className="prompt-content">
          <CopyPrompt prompt={prompt} />
          <p className="prompt-note">Adapt the sections to fit your own routine; keep what helps and leave out what doesn&apos;t.</p>
        </div>
      </section>

      <footer className="site-footer">
        <a className="footer-project-link" href="https://app.joinhandshake.com/ai-showcase/projects/4002430" target="_blank" rel="noreferrer">Morning Command Center on Handshake <span aria-hidden="true">↗</span></a>
        <span>Made with intention by Waleed Albokhari</span>
      </footer>
    </main>
  )
}
