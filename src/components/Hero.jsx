import { useRef, useEffect } from 'react';
import { profile, stats } from '../data';
import TypeWriter from './TypeWriter';
import { useCountUp } from '../hooks/useCountUp';
import './Hero.css';

/* Animated stat — counts from 0 to target on enter */
function StatCounter({ value, label, suffix }) {
  const raw     = String(value);
  const hasPlus = raw.includes('+');
  const num     = parseFloat(raw.replace(/[^0-9.]/g, '')) || 0;
  const isFloat = raw.includes('.');
  const [count, ref] = useCountUp(num, 1800);

  return (
    <div className="hero__stat" ref={ref}>
      <span className="hero__stat-value gradient-text">
        {isFloat ? parseFloat(count).toFixed(2) : count}
        {hasPlus && '+'}
        <span className="hero__stat-suffix">{suffix}</span>
      </span>
      <span className="hero__stat-label">{label}</span>
    </div>
  );
}

export default function Hero() {
  const heroRef = useRef(null);

  /* ── Parallax orbs on mouse move ── */
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const onMove = (e) => {
      const { innerWidth: W, innerHeight: H } = window;
      const x = (e.clientX / W - 0.5) * 2; // -1 → 1
      const y = (e.clientY / H - 0.5) * 2;
      const orbs = el.querySelectorAll('.hero__orb');
      if (orbs[0]) orbs[0].style.transform = `translate(${x * -28}px, ${y * -28}px)`;
      if (orbs[1]) orbs[1].style.transform = `translate(${x *  18}px, ${y *  18}px)`;
      if (orbs[2]) orbs[2].style.transform = `translate(${x * -12}px, ${y *  12}px)`;
    };

    el.addEventListener('mousemove', onMove);
    return () => el.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <section id="hero" className="hero" ref={heroRef}>
      <div className="hero__orb hero__orb--1" />
      <div className="hero__orb hero__orb--2" />
      <div className="hero__orb hero__orb--3" />

      <div className="container hero__content">

        {/* Badge floats in */}
        <div className="hero__badge fade-in">
          <span className="hero__badge-dot" />
          Available for opportunities
        </div>

        {/* Name */}
        <h1 className="hero__name fade-in fade-in-delay-1">
          Hi, I&apos;m{' '}
          <span className="gradient-text">{profile.name}</span>
        </h1>

        {/* Role — mono label */}
        <p className="hero__title fade-in fade-in-delay-2">
          {profile.title}
        </p>

        {/* Tagline types out */}
        <p className="hero__tagline fade-in fade-in-delay-3">
          <TypeWriter
            text={profile.tagline}
            speed={28}
            delay={900}
          />
        </p>

        {/* CTAs */}
        <div className="hero__actions fade-in fade-in-delay-4">
          <a href="#projects" className="btn btn-primary">View My Work</a>
          <a href="#contact"  className="btn btn-outline">Get In Touch</a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
            LinkedIn
          </a>
        </div>

        {/* Stats — each counts up independently */}
        <div className="hero__stats fade-in fade-in-delay-4">
          {stats.map((s) => (
            <StatCounter key={s.label} value={s.value} label={s.label} suffix={s.suffix} />
          ))}
        </div>
      </div>

      <div className="hero__scroll-hint">
        <div className="hero__scroll-line" />
        <span>scroll</span>
      </div>
    </section>
  );
}
