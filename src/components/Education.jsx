import { education, certifications, leadership } from '../data';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Education.css';

export default function Education() {
  const ref = useScrollReveal();

  return (
    <section id="education" className="section">
      <div className="container" ref={ref}>
        <span className="section-label fade-in">Education & Achievements</span>
        <h2 className="section-title fade-in fade-in-delay-1">
          The <span className="gradient-text">foundation</span>
        </h2>
        <p className="section-subtitle fade-in fade-in-delay-2">
          Academic excellence meets hands-on leadership and continuous learning.
        </p>

        <div className="edu__layout">
          {/* Education */}
          <div className="edu__col fade-in fade-in-delay-2">
            <p className="edu__col-title">Education</p>
            <div className="edu__cards">
              {education.map((e, i) => (
                <div key={i} className="glass-card edu__card">
                  <div className="edu__icon">{e.icon}</div>
                  <div className="edu__details">
                    <div className="edu__degree">{e.degree}</div>
                    {e.specialization && <div className="edu__spec">{e.specialization}</div>}
                    <div className="edu__institution">{e.institution}</div>
                    <div className="edu__location">{e.location}</div>
                    <div className="edu__period-row">
                      <span className="tag">{e.period}</span>
                      <span className="edu__grade">{e.grade}</span>
                    </div>
                    {e.note && <div className="edu__note">✓ {e.note}</div>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="edu__right-col">
            {/* Certifications */}
            <div className="fade-in fade-in-delay-3">
              <p className="edu__col-title">Certifications</p>
              <div className="edu__certs">
                {certifications.map((c, i) => (
                  <div key={i} className="glass-card edu__cert">
                    <div className="edu__cert-icon">{c.icon}</div>
                    <div>
                      <div className="edu__cert-title">{c.title}</div>
                      <div className="edu__cert-issuer">{c.issuer}</div>
                      <div className="edu__cert-date">{c.date}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Leadership */}
            <div className="fade-in fade-in-delay-4">
              <p className="edu__col-title">Leadership & Sports</p>
              <div className="edu__certs">
                {leadership.map((l, i) => (
                  <div key={i} className="glass-card edu__cert">
                    <div className="edu__cert-icon">{l.icon}</div>
                    <div>
                      <div className="edu__cert-title">{l.title}</div>
                      <div className="edu__cert-issuer">{l.description}</div>
                      <div className="edu__cert-date">{l.date}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
