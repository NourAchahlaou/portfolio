import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';

const HREFS = ['about', 'experience', 'projects', 'skills', 'contact'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lang, toggle, t } = useLanguage();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  // Close the mobile panel automatically if the viewport grows back past the
  // breakpoint (e.g. rotating a phone to landscape or resizing a desktop window).
  useEffect(() => {
    const fn = () => { if (window.innerWidth > 860) setMobileOpen(false); };
    window.addEventListener('resize', fn);
    return () => window.removeEventListener('resize', fn);
  }, []);

  const closeMobile = () => setMobileOpen(false);

  const LangToggle = ({ style }) => (
    <button
      onClick={toggle}
      aria-label="toggle language"
      style={{
        fontFamily: 'var(--mono)', fontSize: '0.65rem',
        color: 'var(--txt2)', background: 'transparent', border: '1px solid var(--border)',
        borderRadius: 3, padding: '0.3rem 0.55rem', cursor: 'pointer', letterSpacing: '0.03em',
        transition: 'color 0.15s, border-color 0.15s',
        ...style,
      }}
      onMouseEnter={e => { e.currentTarget.style.color = 'var(--accent)'; e.currentTarget.style.borderColor = 'var(--accent)'; }}
      onMouseLeave={e => { e.currentTarget.style.color = 'var(--txt2)'; e.currentTarget.style.borderColor = 'var(--border)'; }}
    >
      <span style={{ opacity: lang === 'en' ? 1 : 0.4, fontWeight: lang === 'en' ? 600 : 400 }}>EN</span>
      {' / '}
      <span style={{ opacity: lang === 'fr' ? 1 : 0.4, fontWeight: lang === 'fr' ? 600 : 400 }}>FR</span>
    </button>
  );

  const CvLink = ({ style }) => (
    <a
      href={lang === 'fr' ? '/cv-fr.pdf' : '/cv-en.pdf'}
      download
      style={{
        fontFamily: 'var(--mono)', fontSize: '0.65rem',
        color: 'var(--bg)', background: 'var(--accent)', border: '1px solid var(--accent)',
        borderRadius: 3, padding: '0.3rem 0.65rem', cursor: 'pointer', letterSpacing: '0.03em',
        textDecoration: 'none', transition: 'opacity 0.15s', textAlign: 'center',
        ...style,
      }}
      onMouseEnter={e => { e.currentTarget.style.opacity = 0.85; }}
      onMouseLeave={e => { e.currentTarget.style.opacity = 1; }}
    >
      ↓ {t.nav.cv}
    </a>
  );

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        background: (scrolled || mobileOpen) ? 'rgba(14,14,16,0.92)' : 'transparent',
        WebkitBackdropFilter: (scrolled || mobileOpen) ? 'blur(16px)' : 'none',
        backdropFilter: (scrolled || mobileOpen) ? 'blur(16px)' : 'none',
        borderBottom: (scrolled || mobileOpen) ? '1px solid var(--border)' : 'none',
        transition: 'background 0.3s, border-color 0.3s',
      }}
    >
      <div className="container" style={{ height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative' }}>
        <a href="#hero" onClick={closeMobile} style={{ textDecoration: 'none', display: 'flex', alignItems: 'baseline', gap: '0.2rem', minWidth: 0 }}>
          <span style={{ fontFamily: 'var(--mono)', fontSize: '0.7rem', color: 'var(--txt3)', flexShrink: 0 }}>~/</span>
          <span style={{ fontFamily: 'var(--mono)', fontSize: '0.82rem', color: 'var(--accent)', fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Nour Achahlaou</span>
        </a>

        {/* Desktop nav */}
        <nav className="nav-links">
          {HREFS.map((key, i) => (
            <a key={key} href={`#${key}`}
              style={{ fontFamily: 'var(--mono)', fontSize: '0.7rem', color: 'var(--txt2)', textDecoration: 'none', padding: '0.4rem 0.7rem', borderRadius: 2, transition: 'color 0.15s, background 0.15s' }}
              onMouseEnter={e => { e.currentTarget.style.color = 'var(--accent)'; e.currentTarget.style.background = 'rgba(232,255,110,0.06)'; }}
              onMouseLeave={e => { e.currentTarget.style.color = 'var(--txt2)';   e.currentTarget.style.background = 'transparent'; }}
            >
              <span style={{ color: 'var(--txt3)', fontSize: '0.62rem' }}>0{i + 1}.</span> {t.nav[key]}
            </a>
          ))}

          <LangToggle style={{ marginLeft: '0.75rem' }} />
          <CvLink style={{ marginLeft: '0.5rem' }} />
        </nav>

        {/* Mobile hamburger */}
        <button
          className="nav-burger"
          onClick={() => setMobileOpen(o => !o)}
          aria-label={mobileOpen ? 'close menu' : 'open menu'}
          aria-expanded={mobileOpen}
          style={{
            alignItems: 'center', justifyContent: 'center',
            width: 38, height: 38, background: 'transparent',
            border: '1px solid var(--border)', borderRadius: 4,
            color: 'var(--txt)', cursor: 'pointer', flexShrink: 0,
          }}
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>

        {/* Mobile dropdown panel */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              className="nav-mobile-panel open"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
            >
              {HREFS.map((key, i) => (
                <a key={key} href={`#${key}`} onClick={closeMobile}
                  style={{ fontFamily: 'var(--mono)', fontSize: '0.85rem', color: 'var(--txt2)', textDecoration: 'none', padding: '0.85rem 0.25rem', borderBottom: '1px solid var(--border)' }}
                >
                  <span style={{ color: 'var(--txt3)', fontSize: '0.7rem' }}>0{i + 1}.</span> {t.nav[key]}
                </a>
              ))}
              <div style={{ display: 'flex', gap: '0.6rem', marginTop: '1rem' }}>
                <LangToggle style={{ flex: '0 0 auto' }} />
                <CvLink style={{ flex: 1 }} />
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
