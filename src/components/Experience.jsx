import { experience } from '../data';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Experience.css';

export default function Experience() {
  const ref = useScrollReveal();

  return (
    <section id="experience" className="section">
      <div className="container" ref={ref}>
        <span className="section-label fade-in">Experience</span>
        <h2 className="section-title fade-in fade-in-delay-1">
          Where I&apos;ve <span className="gradient-text">worked</span>
        </h2>
        <p className="section-subtitle fade-in fade-in-delay-2">
          Professional experience building AI systems that operate in real production environments.
        </p>

        <div className="exp__timeline">
          {experience.map((job, i) => (
            <div key={i} className={`exp__item fade-in fade-in-delay-${Math.min(i + 2, 4)}`}>
              <div className="exp__line-col">
                <div className={`exp__dot ${job.current ? 'exp__dot--active' : ''}`} />
                {i < experience.length - 1 && <div className="exp__connector" />}
              </div>

              <div className="glass-card exp__card">
                <div className="exp__header">
                  <div>
                    <div className="exp__role">{job.role}</div>
                    <div className="exp__company">{job.company} · {job.location}</div>
                  </div>
                  <div className="exp__meta">
                    <span className={`exp__badge ${job.current ? 'exp__badge--active' : ''}`}>
                      {job.current && <span className="exp__badge-dot" />}
                      {job.period}
                    </span>
                  </div>
                </div>

                <ul className="exp__bullets">
                  {job.bullets.map((b, j) => (
                    <li key={j} className="exp__bullet">{b}</li>
                  ))}
                </ul>

                <div className="exp__stack">
                  {job.stack.map((t) => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
