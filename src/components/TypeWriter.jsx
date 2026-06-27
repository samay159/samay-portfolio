import { useState, useEffect } from 'react';
import './TypeWriter.css';

export default function TypeWriter({ text, speed = 30, delay = 0, className = '' }) {
  const [displayed, setDisplayed] = useState('');
  const [started,   setStarted]   = useState(false);
  const [done,      setDone]       = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  useEffect(() => {
    if (!started || done) return;
    if (displayed.length >= text.length) { setDone(true); return; }
    const t = setTimeout(
      () => setDisplayed(text.slice(0, displayed.length + 1)),
      speed
    );
    return () => clearTimeout(t);
  }, [started, displayed, text, speed, done]);

  return (
    <span className={className}>
      {displayed}
      {!done && <span className="tw-cursor" aria-hidden="true" />}
    </span>
  );
}
