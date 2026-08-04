import { useLanguage } from '../context/LanguageContext.jsx';
import { motion } from 'framer-motion';
import { portfolioApi } from '../api/index.js';
import { useAsync } from '../hooks/useAsync.js';
import { SectionHeader, LoadingRows, EmptyState } from './UI.jsx';

const PALETTE = [
  { dot: 'var(--accent)',  dim: 'rgba(232,255,110,0.06)', border: 'rgba(232,255,110,0.18)' },
  { dot: 'var(--accent3)', dim: 'rgba(110,181,255,0.06)', border: 'rgba(110,181,255,0.18)' },
  { dot: 'var(--accent4)', dim: 'rgba(176,110,255,0.06)', border: 'rgba(176,110,255,0.18)' },
  { dot: 'var(--accent2)', dim: 'rgba(255,110,110,0.06)', border: 'rgba(255,110,110,0.18)' },
];

function Marquee({ items }) {
  const doubled = [...items, ...items];
  return (
    <div className="marquee-outer" style={{ marginBottom: '3.5rem' }}>
      <div className="marquee-track">
        {doubled.map((item, i) => (
          <span key={i} style={{ fontFamily: 'var(--mono)', fontSize: '0.75rem', color: 'var(--txt3)', whiteSpace: 'nowrap' }}>
            <span style={{ color: 'var(--accent)', marginRight: '0.75rem' }}>·</span>{item}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  const { t } = useLanguage();
  const { data, loading, error } = useAsync(() => portfolioApi.getSkills().then(r => r.data));
  const skills   = data || [];
  const allItems = skills.flatMap(s => s.items || []);

  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeader tag={t.skills.tag} heading={t.skills.heading} accentColor="var(--accent4)" />

        {loading && <LoadingRows count={3} />}
        {error   && <EmptyState message={`// error: ${error}`} />}
        {!loading && !error && skills.length === 0 && <EmptyState />}

        {!loading && allItems.length > 0 && <Marquee items={allItems} />}

        {!loading && skills.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1rem' }}>
            {skills.map((skill, i) => {
              const pal = PALETTE[i % PALETTE.length];
              return (
                <motion.div key={skill._id}
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  style={{ background: pal.dim, border: `1px solid ${pal.border}`, borderRadius: 4, padding: '1.5rem' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
                    <div style={{ width: 6, height: 6, borderRadius: '50%', background: pal.dot, flexShrink: 0 }} />
                    <h3 style={{ fontFamily: 'var(--mono)', fontSize: '0.68rem', letterSpacing: '0.12em', color: pal.dot }}>
                      {skill.category.toUpperCase()}
                    </h3>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                    {skill.items?.map((item, j) => (
                      <motion.span key={item}
                        initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
                        transition={{ delay: i * 0.04 + j * 0.03 }}
                        style={{ fontFamily: 'var(--mono)', fontSize: '0.7rem', padding: '0.25rem 0.6rem', background: 'var(--bg)', border: '1px solid var(--border)', color: 'var(--txt2)', borderRadius: 2 }}
                      >{item}</motion.span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
