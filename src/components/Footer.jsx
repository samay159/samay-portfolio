import Logo from './Logo';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="divider" />
      <div className="container footer__inner">
        <div className="footer__logo">
          <span className="footer__logo-mark"><Logo size={28} /></span>
          <span>Samay Balar</span>
        </div>
        <p className="footer__copy">
          © {year} · Samay Balar | AI Developer
        </p>
        <a href="#hero" className="footer__top-btn" aria-label="Back to top">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="18 15 12 9 6 15"/>
          </svg>
          Top
        </a>
      </div>
    </footer>
  );
}
