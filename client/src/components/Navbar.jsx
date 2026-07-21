import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const LINKS = [
  { href: '#about',      label: 'about',      n: '01' },
  { href: '#experience', label: 'experience', n: '02' },
  { href: '#projects',   label: 'projects',   n: '03' },
  { href: '#skills',     label: 'skills',     n: '04' },
  { href: '#contact',    label: 'contact',    n: '05' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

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
          <span style={{ fontFamily: 'var(--mono)', fontSize: '0.82rem', color: 'var(--accent)', fontWeight: 500 }}>nour</span>
        </a>

        <nav style={{ display: 'flex', gap: '0.25rem', alignItems: 'center' }}>
          {LINKS.map(l => (
            <a key={l.href} href={l.href}
              style={{ fontFamily: 'var(--mono)', fontSize: '0.7rem', color: 'var(--txt2)', textDecoration: 'none', padding: '0.4rem 0.7rem', borderRadius: 2, transition: 'color 0.15s, background 0.15s' }}
              onMouseEnter={e => { e.currentTarget.style.color = 'var(--accent)'; e.currentTarget.style.background = 'rgba(232,255,110,0.06)'; }}
              onMouseLeave={e => { e.currentTarget.style.color = 'var(--txt2)';   e.currentTarget.style.background = 'transparent'; }}
            >
              <span style={{ color: 'var(--txt3)', fontSize: '0.62rem' }}>{l.n}.</span> {l.label}
            </a>
          ))}
          <Link to="/admin"
            className="btn"
            style={{ marginLeft: '0.5rem', fontSize: '0.65rem', padding: '0.35rem 0.75rem' }}
          >admin</Link>
        </nav>
      </div>
    </motion.header>
  );
}
