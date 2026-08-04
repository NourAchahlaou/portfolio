import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext.jsx';

const HREFS = ['about', 'experience', 'projects', 'skills', 'contact'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { lang, toggle, t } = useLanguage();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? 'rgba(14,14,16,0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border)' : 'none',
        transition: 'background 0.3s, border-color 0.3s',
      }}
    >
      <div className="container" style={{ height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <a href="#hero" style={{ textDecoration: 'none', display: 'flex', alignItems: 'baseline', gap: '0.2rem' }}>
          <span style={{ fontFamily: 'var(--mono)', fontSize: '0.7rem', color: 'var(--txt3)' }}>~/</span>
          <span style={{ fontFamily: 'var(--mono)', fontSize: '0.82rem', color: 'var(--accent)', fontWeight: 500 }}>Nour Achahlaou</span>
        </a>

        <nav style={{ display: 'flex', gap: '0.25rem', alignItems: 'center' }}>
          {HREFS.map((key, i) => (
            <a key={key} href={`#${key}`}
              style={{ fontFamily: 'var(--mono)', fontSize: '0.7rem', color: 'var(--txt2)', textDecoration: 'none', padding: '0.4rem 0.7rem', borderRadius: 2, transition: 'color 0.15s, background 0.15s' }}
              onMouseEnter={e => { e.currentTarget.style.color = 'var(--accent)'; e.currentTarget.style.background = 'rgba(232,255,110,0.06)'; }}
              onMouseLeave={e => { e.currentTarget.style.color = 'var(--txt2)';   e.currentTarget.style.background = 'transparent'; }}
            >
              <span style={{ color: 'var(--txt3)', fontSize: '0.62rem' }}>0{i + 1}.</span> {t.nav[key]}
            </a>
          ))}

          <button
            onClick={toggle}
            aria-label="toggle language"
            style={{
              marginLeft: '0.75rem', fontFamily: 'var(--mono)', fontSize: '0.65rem',
              color: 'var(--txt2)', background: 'transparent', border: '1px solid var(--border)',
              borderRadius: 3, padding: '0.3rem 0.55rem', cursor: 'pointer', letterSpacing: '0.03em',
              transition: 'color 0.15s, border-color 0.15s',
            }}
            onMouseEnter={e => { e.currentTarget.style.color = 'var(--accent)'; e.currentTarget.style.borderColor = 'var(--accent)'; }}
            onMouseLeave={e => { e.currentTarget.style.color = 'var(--txt2)'; e.currentTarget.style.borderColor = 'var(--border)'; }}
          >
            <span style={{ opacity: lang === 'en' ? 1 : 0.4, fontWeight: lang === 'en' ? 600 : 400 }}>EN</span>
            {' / '}
            <span style={{ opacity: lang === 'fr' ? 1 : 0.4, fontWeight: lang === 'fr' ? 600 : 400 }}>FR</span>
          </button>

          <a
            href={lang === 'fr' ? '/cv-fr.pdf' : '/cv-en.pdf'}
            download
            style={{
              marginLeft: '0.5rem', fontFamily: 'var(--mono)', fontSize: '0.65rem',
              color: 'var(--bg)', background: 'var(--accent)', border: '1px solid var(--accent)',
              borderRadius: 3, padding: '0.3rem 0.65rem', cursor: 'pointer', letterSpacing: '0.03em',
              textDecoration: 'none', transition: 'opacity 0.15s',
            }}
            onMouseEnter={e => { e.currentTarget.style.opacity = 0.85; }}
            onMouseLeave={e => { e.currentTarget.style.opacity = 1; }}
          >
            ↓ {t.nav.cv}
          </a>
        </nav>
      </div>
    </motion.header>
  );
}
