import { projects } from '../data';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Projects.css';

export default function Projects() {
  const ref = useScrollReveal();

  return (
    <section id="projects" className="section">
      <div className="container" ref={ref}>
        <span className="section-label fade-in">Projects</span>
        <h2 className="section-title fade-in fade-in-delay-1">
          Things I&apos;ve <span className="gradient-text">built</span>
        </h2>
        <p className="section-subtitle fade-in fade-in-delay-2">
          Real systems with real users. The work platform my company runs on, AI reporting for ERP
          clients, and the mobile app built around them.
        </p>

        <div className="projects__grid">
          {projects.map((p, i) => (
            <div
              key={p.title}
              className={`glass-card projects__card fade-in fade-in-delay-${Math.min(i + 2, 4)} ${p.featured ? 'projects__card--featured' : ''}`}
            >
              {/* Header row: icon left, badge right — no pseudo-element overlap */}
              <div className="projects__header">
                <div className="projects__header-left">
                  <span className="projects__icon">{p.icon}</span>
                  {p.featured && (
                    <span className="projects__featured-pill">★ Featured</span>
                  )}
                </div>
                <span
                  className="projects__badge"
                  style={{ '--badge-color': p.badgeColor }}
                >
                  {p.badge}
                </span>
              </div>

              <h3 className="projects__title">{p.title}</h3>
              <p className="projects__subtitle">{p.subtitle}</p>
              <p className="projects__desc">{p.description}</p>

              {p.arch && (
                <div className="projects__arch" aria-label="Architecture">
                  {p.arch.map((layer, j) => (
                    <span key={layer} className="projects__arch-step">
                      {j > 0 && <span className="projects__arch-arrow">→</span>}
                      <span className="projects__arch-layer">{layer}</span>
                    </span>
                  ))}
                </div>
              )}

              {p.highlights && (
                <ul className="projects__highlights">
                  {p.highlights.map((h) => (
                    <li key={h} className="projects__highlight">{h}</li>
                  ))}
                </ul>
              )}

              {p.metrics && (
                <div className="projects__metrics">
                  {p.metrics.map((m) => (
                    <span key={m} className="projects__metric">{m}</span>
                  ))}
                </div>
              )}

              <div className="projects__tags">
                {p.tags.map((t) => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
