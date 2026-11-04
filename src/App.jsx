import { useEffect } from 'react';
import Splash         from './components/Splash';
import Particles      from './components/Particles';
import Cursor         from './components/Cursor';
import ScrollProgress from './components/ScrollProgress';
import Navbar         from './components/Navbar';
import Hero           from './components/Hero';
import About          from './components/About';
import Experience     from './components/Experience';
import Projects       from './components/Projects';
import Approach       from './components/Approach';
import Skills         from './components/Skills';
import Education      from './components/Education';
import Contact        from './components/Contact';
import Footer         from './components/Footer';

/* ── Scramble helper ── */
const SCRAMBLE_CHARS = '!@#$%^&*ABCDEFabcdef0123456789?><';
function runScramble(el, text) {
  let frame = 0;
  const total = text.length * 2.8;
  const run = () => {
    const revealed = Math.floor((frame / total) * text.length);
    el.textContent = text
      .split('')
      .map((ch, i) => {
        if (ch === ' ') return ' ';
        if (i < revealed) return ch;
        return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
      })
      .join('');
    frame++;
    if (frame <= total) setTimeout(run, 28);
    else el.textContent = text;
  };
  run();
}

function App() {

  /* ── Scroll reveal ── */
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.08 }
    );
    document.querySelectorAll('.fade-in').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  /* ── Global glass-card: tilt + spotlight ── */
  useEffect(() => {
    const apply = () => {
      document.querySelectorAll('.glass-card').forEach(card => {
        if (card.dataset.fx) return;
        card.dataset.fx = '1';

        const onMove = (e) => {
          const r  = card.getBoundingClientRect();
          const x  = e.clientX - r.left;
          const y  = e.clientY - r.top;
          const cx = r.width  / 2;
          const cy = r.height / 2;
          /* 3-D tilt — max 6 deg */
          const rotX = ((y - cy) / cy) * -5;
          const rotY = ((x - cx) / cx) *  5;
          card.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-4px)`;
          /* Spotlight via CSS vars */
          card.style.setProperty('--mx', `${x}px`);
          card.style.setProperty('--my', `${y}px`);
        };

        const onLeave = () => {
          card.style.transform = '';
          card.style.transition = 'transform 0.55s cubic-bezier(0.34,1.56,0.64,1)';
          card.style.setProperty('--mx', '-600px');
          card.style.setProperty('--my', '-600px');
          setTimeout(() => { if (card) card.style.transition = ''; }, 560);
        };

        card.addEventListener('mousemove',  onMove);
        card.addEventListener('mouseleave', onLeave);
      });
    };
    apply();
    setTimeout(apply, 350);
  }, []);

  /* ── Magnetic primary buttons ── */
  useEffect(() => {
    const apply = () => {
      document.querySelectorAll('.btn-primary').forEach(btn => {
        if (btn.dataset.magnet) return;
        btn.dataset.magnet = '1';

        const onMove = (e) => {
          const r = btn.getBoundingClientRect();
          const x = (e.clientX - r.left - r.width  / 2) * 0.28;
          const y = (e.clientY - r.top  - r.height / 2) * 0.28;
          btn.style.transform = `translate(${x}px, ${y}px)`;
        };
        const onLeave = () => {
          btn.style.transition = 'transform 0.5s cubic-bezier(0.34,1.56,0.64,1)';
          btn.style.transform  = '';
          setTimeout(() => { if (btn) btn.style.transition = ''; }, 500);
        };

        btn.addEventListener('mousemove',  onMove);
        btn.addEventListener('mouseleave', onLeave);
      });
    };
    apply();
    setTimeout(apply, 350);
  }, []);

  /* ── Section label text scramble on enter ── */
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            obs.unobserve(e.target);
            const text = e.target.dataset.label || e.target.textContent;
            setTimeout(() => runScramble(e.target, text), 120);
          }
        });
      },
      { threshold: 0.6 }
    );
    document.querySelectorAll('.section-label').forEach(el => {
      el.dataset.label = el.textContent; // store original
      obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <Splash />
      <Cursor />
      <ScrollProgress />
      <Particles />
      <Navbar />
      <main>
        <Hero />
        <About />
        <div className="divider" />
        <Experience />
        <div className="divider" />
        <Projects />
        <div className="divider" />
        <Approach />
        <div className="divider" />
        <Skills />
        <div className="divider" />
        <Education />
        <div className="divider" />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
