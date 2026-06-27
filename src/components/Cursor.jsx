import { useEffect, useRef } from 'react';
import './Cursor.css';

export default function Cursor() {
  const dotRef  = useRef(null);
  const ringRef = useRef(null);
  const pos   = useRef({ x: -200, y: -200 });
  const ring  = useRef({ x: -200, y: -200 });
  const animId = useRef(null);

  useEffect(() => {
    const dot  = dotRef.current;
    const ringEl = ringRef.current;

    /* ── Instant dot ── */
    const onMove = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
      dot.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    };

    /* ── Lagging ring ── */
    const tick = () => {
      ring.current.x += (pos.current.x - ring.current.x) * 0.1;
      ring.current.y += (pos.current.y - ring.current.y) * 0.1;
      ringEl.style.transform = `translate(${ring.current.x}px, ${ring.current.y}px)`;
      animId.current = requestAnimationFrame(tick);
    };
    tick();

    /* ── Hover expand ── */
    const addHover = () => {
      document.querySelectorAll('a, button, .glass-card, .skills__item, .navbar__link').forEach(el => {
        el.addEventListener('mouseenter', onEnter);
        el.addEventListener('mouseleave', onLeave);
      });
    };

    const onEnter = () => {
      ringEl.classList.add('cursor-ring--hover');
      dot.classList.add('cursor-dot--hover');
    };
    const onLeave = () => {
      ringEl.classList.remove('cursor-ring--hover');
      dot.classList.remove('cursor-dot--hover');
    };

    /* ── Click ripple ── */
    const onClick = (e) => {
      const r = document.createElement('div');
      r.className = 'cursor-ripple';
      r.style.cssText = `left:${e.clientX}px;top:${e.clientY}px`;
      document.body.appendChild(r);
      r.addEventListener('animationend', () => r.remove());
    };

    document.addEventListener('mousemove', onMove);
    document.addEventListener('click', onClick);
    addHover();
    setTimeout(addHover, 600); // catch late-rendered elements

    return () => {
      cancelAnimationFrame(animId.current);
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('click', onClick);
    };
  }, []);

  return (
    <>
      <div ref={dotRef}  className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  );
}
