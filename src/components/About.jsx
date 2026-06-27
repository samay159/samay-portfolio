import { profile } from '../data';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './About.css';

export default function About() {
  const ref = useScrollReveal();

  return (
    <section id="about" className="section">
      <div className="container" ref={ref}>
        <div className="about__grid fade-in">
          <div className="about__text">
            <span className="section-label">About Me</span>
            <h2 className="section-title">
              Turning AI into <span className="gradient-text">real systems</span>
            </h2>
            <p className="about__para">
              I&apos;m a final-year B.Tech (CSE) student and working AI Developer at SolutionOne ERP,
              where I build systems that don&apos;t just answer questions — they act autonomously.
            </p>
            <p className="about__para">
              My B.Tech thesis wasn&apos;t a prototype. It went live in production, handling real
              company-wide data across three integrated modules: a conversational LLM + SQL Agent,
              a RAG-based FAQ system, and Power BI dashboards — all built end-to-end by me.
            </p>
            <p className="about__para">
              I care about the full lifecycle: architecture, implementation, testing, and deployment.
              I write backend APIs that have to hold up under real users, not just demo conditions.
            </p>

            <div className="about__contact-row">
              <a href={`mailto:${profile.email}`} className="about__contact-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                {profile.email}
              </a>
              <span className="about__contact-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
                </svg>
                {profile.phone}
              </span>
              <span className="about__contact-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                {profile.location}
              </span>
            </div>
          </div>

          <div className="about__card-col">
            <div className="about__avatar-card glass-card">
              <div className="about__avatar">
                <span>SB</span>
              </div>
              <div className="about__avatar-info">
                <p className="about__avatar-name">{profile.name}</p>
                <p className="about__avatar-role">Junior AI Developer</p>
                <div className="about__avatar-status">
                  <span className="about__status-dot" />
                  Currently building @ SolutionOne ERP
                </div>
              </div>
            </div>

            <div className="glass-card about__quick-facts">
              <p className="about__quick-title">Quick facts</p>
              {[
                ['🎓', 'CGPA 9.03/10 — Zero backlogs'],
                ['🚀', 'Production AI system, not prototype'],
                ['💡', 'LLMs · RAG · SQL Agents · Power BI'],
                ['🛠️', 'Full-stack: React + Node + MySQL'],
                ['📱', 'Building SplitRide on Flutter'],
              ].map(([icon, text]) => (
                <div key={text} className="about__fact">
                  <span>{icon}</span>
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
