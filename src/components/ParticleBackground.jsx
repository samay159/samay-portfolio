import { useEffect, useRef } from 'react';

const PARTICLE_COUNT = 70;
const CONNECTION_DIST = 155;
const MOUSE_RADIUS = 130;
const GRID_SIZE = 58;

export default function ParticleBackground() {
  const canvasRef = useRef(null);
  const stateRef = useRef({ particles: [], mouse: { x: -9999, y: -9999 }, animId: null });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const state = stateRef.current;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    state.particles = Array.from({ length: PARTICLE_COUNT }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.6 + 0.8,
      alpha: Math.random() * 0.45 + 0.2,
    }));

    const onMouseMove = (e) => { state.mouse.x = e.clientX; state.mouse.y = e.clientY; };
    window.addEventListener('mousemove', onMouseMove);

    let ringPulse = 0;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // ── Subtle grid ──
      ctx.lineWidth = 0.5;
      ctx.strokeStyle = 'rgba(99, 102, 241, 0.055)';
      for (let x = 0; x <= canvas.width; x += GRID_SIZE) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
      }
      for (let y = 0; y <= canvas.height; y += GRID_SIZE) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
      }

      // ── Find closest particle to mouse ──
      let closestIdx = -1;
      let closestDist = Infinity;
      state.particles.forEach((p, i) => {
        const d = Math.hypot(p.x - state.mouse.x, p.y - state.mouse.y);
        if (d < MOUSE_RADIUS && d < closestDist) { closestDist = d; closestIdx = i; }
      });

      // ── Update particles ──
      state.particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      });

      // ── Draw connections ──
      for (let i = 0; i < state.particles.length; i++) {
        for (let j = i + 1; j < state.particles.length; j++) {
          const pi = state.particles[i];
          const pj = state.particles[j];
          const dist = Math.hypot(pi.x - pj.x, pi.y - pj.y);
          if (dist < CONNECTION_DIST) {
            const nearMouse = i === closestIdx || j === closestIdx;
            const t = 1 - dist / CONNECTION_DIST;
            const alpha = nearMouse ? t * 0.55 : t * 0.1;
            ctx.beginPath();
            ctx.moveTo(pi.x, pi.y);
            ctx.lineTo(pj.x, pj.y);
            ctx.strokeStyle = nearMouse
              ? `rgba(167, 139, 250, ${alpha})`
              : `rgba(99, 102, 241, ${alpha})`;
            ctx.lineWidth = nearMouse ? 0.9 : 0.5;
            ctx.stroke();
          }
        }
      }

      // ── Draw particles ──
      state.particles.forEach((p, i) => {
        const isClosest = i === closestIdx;

        if (isClosest) {
          // Outer glow
          const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, 22);
          g.addColorStop(0, 'rgba(196, 148, 255, 0.55)');
          g.addColorStop(1, 'rgba(139, 92, 246, 0)');
          ctx.beginPath();
          ctx.arc(p.x, p.y, 22, 0, Math.PI * 2);
          ctx.fillStyle = g;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, isClosest ? p.r * 2.2 : p.r, 0, Math.PI * 2);
        ctx.fillStyle = isClosest
          ? 'rgba(232, 210, 255, 0.95)'
          : `rgba(139, 92, 246, ${p.alpha})`;
        ctx.fill();
      });

      // ── Ring around closest particle ──
      if (closestIdx !== -1) {
        ringPulse += 0.04;
        const p = state.particles[closestIdx];
        const ringR = 18 + Math.sin(ringPulse) * 3;

        // Outer faint ring
        ctx.beginPath();
        ctx.arc(p.x, p.y, ringR + 7, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(167, 139, 250, 0.12)';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Main ring
        ctx.beginPath();
        ctx.arc(p.x, p.y, ringR, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(196, 148, 255, 0.65)';
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }

      state.animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(state.animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  );
}
