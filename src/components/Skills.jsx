import { skills } from '../data';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Skills.css';

export default function Skills() {
  const ref = useScrollReveal();

  return (
    <section id="skills" className="section">
      <div className="container" ref={ref}>
        <span className="section-label fade-in">Skills</span>
        <h2 className="section-title fade-in fade-in-delay-1">
          My <span className="gradient-text">tech stack</span>
        </h2>
        <p className="section-subtitle fade-in fade-in-delay-2">
          A broad toolkit spanning AI/ML, full-stack development, data engineering, and mobile.
        </p>

        <div className="skills__grid">
          {skills.map((group, i) => (
            <div
              key={group.category}
              className={`glass-card skills__group fade-in fade-in-delay-${Math.min(i + 1, 4)}`}
              style={{ '--group-color': group.color }}
            >
              <div className="skills__group-header">
                <div className="skills__group-dot" />
                <span className="skills__group-name">{group.category}</span>
              </div>

              <div className="skills__items">
                {group.items.map((item, j) => (
                  <span
                    key={item}
                    className="skills__item"
                    style={{ '--stagger': j }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
