import { useState, useEffect } from 'react';
import Logo from './Logo';
import { profile } from '../data';
import './Splash.css';

export default function Splash() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);     // start fade-out
  const [hidden, setHidden] = useState(false);  // unmount

  /* Animate the loading progress 0 → 100 */
  useEffect(() => {
    document.body.style.overflow = 'hidden';

    let raf;
    const start = performance.now();
    const DURATION = 1700;

    const tick = (now) => {
      const t = Math.min((now - start) / DURATION, 1);
      const eased = 1 - Math.pow(1 - t, 3); // ease-out cubic
      setProgress(Math.round(eased * 100));
      if (t < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => setDone(true), 240); // hold at 100%, then fade
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  /* After the fade-out transition, unmount and restore scrolling */
  useEffect(() => {
    if (!done) return;
    const t = setTimeout(() => {
      setHidden(true);
      document.body.style.overflow = '';
    }, 700);
    return () => clearTimeout(t);
  }, [done]);

  if (hidden) return null;

  return (
    <div className={`splash ${done ? 'splash--out' : ''}`} aria-hidden={done} role="status">
      <div className="splash__glow" />

      <div className="splash__inner">
        <div className="splash__logo"><Logo size={96} /></div>
        <div className="splash__name">{profile.name}</div>
        <div className="splash__role">{profile.title}</div>

        <div className="splash__bar">
          <div className="splash__bar-fill" style={{ width: `${progress}%` }} />
        </div>
        <div className="splash__pct">{progress}%</div>
      </div>
    </div>
  );
}
