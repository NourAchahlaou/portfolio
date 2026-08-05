import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTypewriter } from '../hooks/useTypewriter.js';
import { TrafficLights } from './UI.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';

const LINES = [
  { text: 'const engineer = {',                         cls: 'syn-kw'   },
  { text: '  name:     "Nour Achahlaou",',              cls: 'syn-prop' },
  { text: '  role:     "Full-Stack + ML",',             cls: 'syn-prop' },
  { text: '  location: "Tunis → Remote",',              cls: 'syn-prop' },
  { text: '  stack:    ["FastAPI","React","YOLOv8"],',  cls: 'syn-prop' },
  { text: '  open:     true,',                          cls: 'syn-prop' },
  { text: '};',                                         cls: 'syn-kw'   },
  { text: '',                                           cls: ''          },
  { text: '// @ Airbus Atlantic  shipping 30fps ML',  cls: 'syn-cmt'  },
];

function SyntaxLine({ line }) {
  if (!line.text) return <span>&nbsp;</span>;
  if (line.cls === 'syn-kw')  return <span className="syn-kw">{line.text}</span>;
  if (line.cls === 'syn-cmt') return <span className="syn-cmt">{line.text}</span>;

  // prop line: key / colon / value
  const m = line.text.match(/^(\s*)(\w+)(:)\s*(.+)$/);
  if (m) {
    const [, ws, key, colon, val] = m;
    const isStr = val.startsWith('"') || val.startsWith('[');
    return (
      <>
        <span className="syn-prop">{ws}{key}</span>
        <span style={{ color: 'var(--txt3)' }}>{colon}{'  '}</span>
        <span className={isStr ? 'syn-str' : 'syn-num'}>{val}</span>
      </>
    );
  }
  return <span>{line.text}</span>;
}

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.6, ease: 'easeOut' },
});

export default function Hero() {
  const { displayed, done } = useTypewriter(LINES);
  const { t } = useLanguage();
  const [glow, setGlow] = useState({ x: 0, y: 0, active: false });

  return (
    <section id="hero"
      onMouseMove={e => {
        const r = e.currentTarget.getBoundingClientRect();
        setGlow({ x: e.clientX - r.left, y: e.clientY - r.top, active: true });
      }}
      onMouseLeave={() => setGlow(g => ({ ...g, active: false }))}
      style={{ minHeight: 'var(--vh100)', display: 'flex', alignItems: 'center', paddingTop: 80, paddingBottom: 40, position: 'relative', overflow: 'hidden' }}>

      {/* Cursor-follow glow */}
      <div style={{
        position: 'absolute', left: glow.x - 220, top: glow.y - 220, width: 440, height: 440,
        borderRadius: '50%', pointerEvents: 'none', zIndex: 0,
        background: 'radial-gradient(circle, rgba(232,255,110,0.05) 0%, transparent 70%)',
        opacity: glow.active ? 1 : 0, transition: 'opacity 0.4s ease',
        transform: 'translate3d(0,0,0)',
      }} />

      {/* Grid bg */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: 'linear-gradient(rgba(232,255,110,0.025) 1px,transparent 1px),linear-gradient(90deg,rgba(232,255,110,0.025) 1px,transparent 1px)',
        backgroundSize: '80px 80px',
        WebkitMaskImage: 'radial-gradient(ellipse 70% 70% at 50% 50%, black, transparent)',
        maskImage: 'radial-gradient(ellipse 70% 70% at 50% 50%, black, transparent)',
      }} />
      {/* Ambient blob */}
      <div style={{ position: 'absolute', width: 600, height: 600, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(176,110,255,0.07) 0%, transparent 60%)',
        top: '5%', right: '-10%', pointerEvents: 'none',
      }} />

      <div className="container" style={{ width: '100%' }}>
        <div className="hero-grid">

          {/* Left  editorial */}
          <div>
            <motion.p {...fadeUp(0.1)} style={{ fontFamily: 'var(--mono)', fontSize: '0.7rem', color: 'var(--txt3)', letterSpacing: '0.2em', marginBottom: '1.5rem' }}>
              {t.hero.available.toUpperCase()} · 2026
            </motion.p>

            <motion.h1 {...fadeUp(0.2)} style={{ fontFamily: 'var(--serif)', fontWeight: 400, fontSize: 'clamp(3rem, 6vw, 5rem)', lineHeight: 1.05, letterSpacing: '-0.02em', marginBottom: '1.5rem' }}>
              {t.hero.roleTop}<br />
              <em style={{ color: 'var(--accent)', fontStyle: 'italic' }}>{t.hero.roleMid}</em><br />
              {t.hero.roleEnd}
            </motion.h1>

            <motion.div {...fadeUp(0.3)} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
              <div style={{ width: 24, height: 1, background: 'var(--accent)', flexShrink: 0 }} />
              <p style={{ fontFamily: 'var(--mono)', fontSize: '0.72rem', color: 'var(--txt3)', letterSpacing: '0.08em' }}>
                {t.hero.tagline}
              </p>
            </motion.div>

            <motion.p {...fadeUp(0.35)} style={{ color: 'var(--txt2)', lineHeight: 1.8, maxWidth: 400, marginBottom: '2.5rem', fontSize: '0.95rem' }}>
              {t.hero.desc}
            </motion.p>

            <motion.div {...fadeUp(0.45)} style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '3.5rem' }}>
              <a href="#contact" className="btn btn-primary">{t.hero.ctaContact}</a>
              <a href="#projects" className="btn">{t.hero.ctaProjects}</a>
            </motion.div>

            <motion.div {...fadeUp(0.6)} className="hero-stats">
              {[
                { n: '12mo', label: t.hero.stat1 },
                { n: '85%',  label: t.hero.stat2 },
                { n: '30fps', label: t.hero.stat3 },
              ].map(({ n, label }) => (
                <div key={label}>
                  <p style={{ fontFamily: 'var(--mono)', fontSize: '1.3rem', color: 'var(--accent)', fontWeight: 500, lineHeight: 1 }}>{n}</p>
                  <p style={{ fontFamily: 'var(--mono)', fontSize: '0.6rem', color: 'var(--txt3)', marginTop: '0.3rem', letterSpacing: '0.05em' }}>{label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right  code editor */}
          <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, duration: 0.7 }}>
            <div className="editor-chrome">
              <TrafficLights />
              <span style={{ fontFamily: 'var(--mono)', fontSize: '0.62rem', color: 'var(--txt3)', marginLeft: '0.5rem' }}>nour.config.js</span>
            </div>
            <div className="editor-wrap">
              <div className="editor-body">
                <div className="gutter">
                  {LINES.map((_, i) => (
                    <span key={i} className={`line-no${i < displayed.length ? ' lit' : ''}`}>{i + 1}</span>
                  ))}
                </div>
                <div className="code-area">
                  {LINES.map((line, i) => {
                    const shown    = displayed[i];
                    const isActive = i === displayed.length - 1 && !done;
                    if (!shown && i >= displayed.length) return <div key={i} className="code-line" style={{ opacity: 0 }}>·</div>;
                    return (
                      <div key={i} className="code-line">
                        {shown && <SyntaxLine line={shown} />}
                        {isActive && <span className="cursor" />}
                      </div>
                    );
                  })}
                  {done && <span className="cursor" />}
                </div>
              </div>
              <div className="editor-bar">
                <span>JavaScript · UTF-8</span>
                <span style={{ color: 'var(--accent)' }}>● ready</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}
        style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.4rem' }}
      >
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}
          style={{ width: 1, height: 36, background: 'linear-gradient(to bottom, var(--accent), transparent)' }}
        />
        <span style={{ fontFamily: 'var(--mono)', fontSize: '0.58rem', color: 'var(--txt3)', letterSpacing: '0.15em' }}>{t.hero.scroll}</span>
      </motion.div>
    </section>
  );
}
