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
          From thesis to production — here&apos;s what I&apos;ve shipped.
        </p>

        <div className="projects__grid">
          {projects.map((p, i) => (
            <div
              key={i}
              className={`glass-card projects__card fade-in fade-in-delay-${Math.min(i + 2, 4)} ${i === 0 ? 'projects__card--featured' : ''}`}
            >
              {/* Header row: icon left, badge right — no pseudo-element overlap */}
              <div className="projects__header">
                <div className="projects__header-left">
                  <span className="projects__icon">{p.icon}</span>
                  {i === 0 && (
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
