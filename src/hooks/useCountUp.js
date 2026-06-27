import { useState, useEffect, useRef } from 'react';

export function useCountUp(target, duration = 1800) {
  const num     = parseFloat(String(target).replace(/[^0-9.]/g, '')) || 0;
  const isFloat = String(num).includes('.');

  const [count, setCount]   = useState(0);
  const elRef   = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const t0 = performance.now();

          const tick = (now) => {
            const elapsed  = now - t0;
            const progress = Math.min(elapsed / duration, 1);
            const eased    = 1 - Math.pow(1 - progress, 3); // ease-out cubic
            const current  = eased * num;
            setCount(isFloat ? Math.round(current * 100) / 100 : Math.floor(current));
            if (progress < 1) requestAnimationFrame(tick);
            else setCount(num);
          };

          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [num, duration, isFloat]);

  const display = isFloat ? count.toFixed(2) : count;
  return [display, elRef];
}
