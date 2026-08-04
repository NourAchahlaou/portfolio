import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from './UI.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';

function RotatingBadge({ label }) {
  const chars = `• ${label} `.split('');
  return (
    <div style={{
      position: 'absolute', bottom: -18, right: -18, width: 96, height: 96,
      display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2,
    }}>
      <motion.svg
        viewBox="0 0 100 100" width="96" height="96"
        animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 14, ease: 'linear' }}
      >
        <defs>
          <path id="badge-circle" d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0" />
        </defs>
        <circle cx="50" cy="50" r="38" fill="var(--bg)" stroke="var(--border-hi)" strokeWidth="1" />
        <text fontSize="8.2" fill="var(--accent)" fontFamily="var(--mono)" letterSpacing="1.5">
          <textPath href="#badge-circle">{chars.join('')}</textPath>
        </text>
      </motion.svg>
      <div style={{
        position: 'absolute', width: 34, height: 34, borderRadius: '50%',
        background: 'var(--surface)', border: '1px solid var(--border-hi)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem',
      }}>
        ✦
      </div>
    </div>
  );
}

export default function About() {
  const { t } = useLanguage();
  const [imgOk, setImgOk] = useState(true);
  const wrapRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMove = (e) => {
    const r = wrapRef.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ x: py * -10, y: px * 12 });
  };
  const resetTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeader tag={t.about.tag} heading={t.about.heading} />

        <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: '3.5rem', alignItems: 'center', justifyItems: 'center' }}>

          {/* Photo + animated backdrop */}
          <motion.div
            ref={wrapRef}
            onMouseMove={handleMove}
            onMouseLeave={resetTilt}
            initial={{ opacity: 0, scale: 0.94 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ position: 'relative', perspective: 800 }}
          >
            {/* Drifting gradient blobs behind the cutout */}
            <motion.div
              animate={{ x: [0, 18, -10, 0], y: [0, -14, 10, 0], scale: [1, 1.08, 0.96, 1] }}
              transition={{ repeat: Infinity, duration: 11, ease: 'easeInOut' }}
              style={{
                position: 'absolute', width: 300, height: 300, borderRadius: '50%', top: '-8%', left: '-12%',
                background: 'radial-gradient(circle, rgba(232,255,110,0.16) 0%, transparent 70%)',
                filter: 'blur(6px)', zIndex: 0,
              }}
            />
            <motion.div
              animate={{ x: [0, -14, 12, 0], y: [0, 16, -8, 0], scale: [1, 0.94, 1.06, 1] }}
              transition={{ repeat: Infinity, duration: 13, ease: 'easeInOut', delay: 1 }}
              style={{
                position: 'absolute', width: 240, height: 240, borderRadius: '50%', bottom: '-6%', right: '-10%',
                background: 'radial-gradient(circle, rgba(176,110,255,0.14) 0%, transparent 70%)',
                filter: 'blur(6px)', zIndex: 0,
              }}
            />

            <motion.div
              animate={{ rotateX: tilt.x, rotateY: tilt.y }}
              transition={{ type: 'spring', stiffness: 150, damping: 14 }}
              style={{ position: 'relative', zIndex: 1, transformStyle: 'preserve-3d' }}
            >
              {imgOk ? (
                <img
                  src="/profile-cutout.png"
                  alt="Nour Achahlaou"
                  onError={() => setImgOk(false)}
                  style={{ width: '100%', display: 'block', filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.45))' }}
                />
              ) : (
                <div style={{
                  width: '100%', aspectRatio: '4 / 5', borderRadius: 4,
                  border: '1px solid var(--border)', background: 'var(--surface)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: 'var(--serif)', fontSize: '2.5rem', color: 'var(--accent)',
                }}>
                  NA
                </div>
              )}
              <RotatingBadge label={t.about.badge} />
            </motion.div>
          </motion.div>

          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            style={{ maxWidth: 560, textAlign: 'center' }}
          >
            <p style={{ color: 'var(--txt2)', lineHeight: 1.85, fontSize: '0.95rem', marginBottom: '1.25rem' }}>
              {t.about.p1}
            </p>
            <p style={{ color: 'var(--txt2)', lineHeight: 1.85, fontSize: '0.95rem' }}>
              {t.about.p2}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
