import { useLanguage } from '../context/LanguageContext.jsx';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { portfolioApi } from '../api/index.js';
import { useAsync } from '../hooks/useAsync.js';
import { SectionHeader, LoadingRows, EmptyState } from './UI.jsx';

const COLORS = ['var(--accent)', 'var(--accent3)', 'var(--accent4)', 'var(--accent2)'];

export default function Experience() {
  const { t, lang } = useLanguage();
  const { data, loading, error } = useAsync(() => portfolioApi.getExperience().then(r => r.data));
  const [active, setActive] = useState(0);

  const items   = data || [];
  const current = items[active];
  const role     = current && (lang === 'fr' && current.role_fr ? current.role_fr : current.role);
  const location = current && (lang === 'fr' && current.location_fr ? current.location_fr : current.location);
  const bullets  = current && (lang === 'fr' && current.bullets_fr?.length ? current.bullets_fr : current.bullets);

  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHeader tag={t.experience.tag} heading={t.experience.heading} sub={t.experience.sub} />

        {loading && <LoadingRows count={3} />}
        {error   && <EmptyState message={`// error: ${error}`} />}
        {!loading && !error && items.length === 0 && <EmptyState />}

        {!loading && items.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', border: '1px solid var(--border)', borderRadius: 4, overflow: 'hidden' }}>

            {/* Sidebar */}
            <div style={{ borderRight: '1px solid var(--border)', background: 'var(--bg2)' }}>
              {items.map((item, i) => (
                <button key={item._id} onClick={() => setActive(i)}
                  style={{
                    display: 'block', width: '100%', textAlign: 'left',
                    padding: '1.25rem 1.5rem', background: active === i ? 'var(--surface)' : 'transparent',
                    border: 'none', borderBottom: '1px solid var(--border)',
                    borderRight: `2px solid ${active === i ? COLORS[i % 4] : 'transparent'}`,
                    cursor: 'pointer', transition: 'all 0.15s',
                  }}
                >
                  <p style={{ fontFamily: 'var(--mono)', fontSize: '0.72rem', fontWeight: 500, color: active === i ? COLORS[i % 4] : 'var(--txt2)', marginBottom: '0.25rem', transition: 'color 0.15s' }}>
                    {item.company}
                  </p>
                  <p style={{ fontFamily: 'var(--mono)', fontSize: '0.6rem', color: 'var(--txt3)' }}>
                    {item.period?.split(' ')[0]}
                  </p>
                </button>
              ))}
            </div>

            {/* Panel */}
            {current && (
              <motion.div key={current._id}
                initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.22 }}
                style={{ padding: '2rem 2.5rem', background: 'var(--surface)' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <h3 style={{ fontFamily: 'var(--sans)', fontSize: '1.1rem', fontWeight: 500, color: 'var(--txt)' }}>
                    {role}
                  </h3>
                  <span style={{ fontFamily: 'var(--mono)', fontSize: '0.62rem', color: 'var(--txt3)', padding: '0.3rem 0.6rem', border: '1px solid var(--border)', borderRadius: 2 }}>
                    {current.period}
                  </span>
                </div>

                <p style={{ fontFamily: 'var(--mono)', fontSize: '0.7rem', color: COLORS[active % 4], marginBottom: '1.75rem' }}>
                  {current.company}
                  {location && <span style={{ color: 'var(--txt3)' }}> · {location}</span>}
                </p>

                <ul style={{ listStyle: 'none', marginBottom: '1.75rem' }}>
                  {bullets?.map((b, j) => (
                    <motion.li key={j}
                      initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: j * 0.06 }}
                      style={{ display: 'flex', gap: '0.75rem', marginBottom: '0.75rem', alignItems: 'flex-start' }}
                    >
                      <span style={{ color: COLORS[active % 4], fontFamily: 'var(--mono)', fontSize: '0.75rem', flexShrink: 0, marginTop: '0.15rem' }}>→</span>
                      <span style={{ color: 'var(--txt2)', fontSize: '0.875rem', lineHeight: 1.7 }}>{b}</span>
                    </motion.li>
                  ))}
                </ul>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {current.tech?.map(t => <span key={t} className="chip chip-accent">{t}</span>)}
                </div>
              </motion.div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
