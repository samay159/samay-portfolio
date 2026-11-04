import { approach } from '../data';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Approach.css';

export default function Approach() {
  const ref = useScrollReveal();

  return (
    <section id="approach" className="section">
      <div className="container" ref={ref}>
        <span className="section-label fade-in">How I Build</span>
        <h2 className="section-title fade-in fade-in-delay-1">
          AI-native, <span className="gradient-text">production-first</span>
        </h2>
        <p className="section-subtitle fade-in fade-in-delay-2">
          I use AI to build faster, not to skip steps. Every project above was built this way.
        </p>

        <div className="approach__grid">
          {approach.map((a, i) => (
            <div
              key={a.step}
              className={`glass-card approach__card fade-in fade-in-delay-${Math.min(i + 1, 4)}`}
            >
              <span className="approach__step">{a.step}</span>
              <h3 className="approach__title">{a.title}</h3>
              <p className="approach__text">{a.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
