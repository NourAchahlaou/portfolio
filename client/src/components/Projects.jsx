import { useLanguage } from '../context/LanguageContext.jsx';
import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { portfolioApi } from '../api/index.js';
import { useAsync } from '../hooks/useAsync.js';
import { SectionHeader, LoadingRows, EmptyState } from './UI.jsx';

function ProjectMedia({ image, video, title }) {
  const videoRef = useRef(null);

  if (!image && !video) return null;

  return (
    <div
      className="proj-media"
      onMouseEnter={() => videoRef.current?.play()}
      onMouseLeave={() => { if (videoRef.current) { videoRef.current.pause(); videoRef.current.currentTime = 0; } }}
    >
      {image && <img src={image} alt={title} loading="lazy" />}
      {video && (
        <video
          ref={videoRef}
          className={image ? 'proj-media-video' : ''}
          src={video}
          muted
          loop
          playsInline
          preload="metadata"
        />
      )}
    </div>
  );
}

export default function Projects() {
  const { t, lang } = useLanguage();
  const { data, loading, error } = useAsync(() => portfolioApi.getProjects().then(r => r.data));
  const [filter, setFilter] = useState('all');

  const items  = data || [];
  const tags   = ['all', ...new Set(items.flatMap(p => p.tech || []))].slice(0, 10);
  const shown  = filter === 'all' ? items : items.filter(p => p.tech?.includes(filter));

  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeader tag={t.projects.tag} heading={t.projects.heading} accentColor="var(--accent3)" />

        {!loading && items.length > 0 && (
          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
            {tags.map(tag => (
              <button key={tag} onClick={() => setFilter(tag)}
                style={{
                  fontFamily: 'var(--mono)', fontSize: '0.65rem', padding: '0.3rem 0.75rem',
                  borderRadius: 2, cursor: 'pointer', border: '1px solid',
                  borderColor: filter === tag ? 'var(--accent3)' : 'var(--border)',
                  background:  filter === tag ? 'rgba(110,181,255,0.1)' : 'transparent',
                  color:       filter === tag ? 'var(--accent3)' : 'var(--txt3)',
                  transition: 'all 0.15s',
                }}
              >{tag}</button>
            ))}
          </div>
        )}

        {loading && <LoadingRows count={2} />}
        {error   && <EmptyState message={`// error: ${error}`} />}
        {!loading && !error && items.length === 0 && <EmptyState />}

        {!loading && shown.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1px', background: 'var(--border)' }}>
            {shown.map((proj, i) => {
              const title = lang === 'fr' && proj.title_fr ? proj.title_fr : proj.title;
              const description = lang === 'fr' && proj.description_fr ? proj.description_fr : proj.description;
              return (
              <motion.article key={proj._id}
                initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                style={{ background: 'var(--bg2)', position: 'relative', overflow: 'hidden', transition: 'background 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--surface)'}
                onMouseLeave={e => e.currentTarget.style.background = 'var(--bg2)'}
              >
                <ProjectMedia image={proj.image} video={proj.video} title={title} />

                <div style={{ padding: '2rem', position: 'relative' }}>
                  {/* Watermark index */}
                  <span aria-hidden style={{ position: 'absolute', top: '1rem', right: '1.25rem', fontFamily: 'var(--mono)', fontSize: '3.5rem', fontWeight: 500, color: 'rgba(255,255,255,0.03)', lineHeight: 1, userSelect: 'none' }}>
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  {proj.featured && <span className="chip chip-accent" style={{ marginBottom: '1rem', display: 'inline-block' }}>featured</span>}

                  <h3 style={{ fontFamily: 'var(--sans)', fontSize: '1rem', fontWeight: 500, color: 'var(--txt)', marginBottom: '0.75rem', lineHeight: 1.3 }}>
                    {title}
                  </h3>
                  <p style={{ color: 'var(--txt2)', fontSize: '0.875rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                    {description}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '1.5rem' }}>
                    {proj.tech?.slice(0, 5).map(t => <span key={t} className="chip">{t}</span>)}
                    {proj.tech?.length > 5 && <span className="chip">+{proj.tech.length - 5}</span>}
                  </div>
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    {proj.github && (
                      <a href={proj.github} target="_blank" rel="noreferrer"
                        style={{ fontFamily: 'var(--mono)', fontSize: '0.7rem', color: 'var(--txt3)', textDecoration: 'none', transition: 'color 0.15s' }}
                        onMouseEnter={e => e.target.style.color = 'var(--accent)'}
                        onMouseLeave={e => e.target.style.color = 'var(--txt3)'}
                      >↗ github</a>
                    )}
                    {proj.live && (
                      <a href={proj.live} target="_blank" rel="noreferrer"
                        style={{ fontFamily: 'var(--mono)', fontSize: '0.7rem', color: 'var(--txt3)', textDecoration: 'none', transition: 'color 0.15s' }}
                        onMouseEnter={e => e.target.style.color = 'var(--accent3)'}
                        onMouseLeave={e => e.target.style.color = 'var(--txt3)'}
                      >↗ live</a>
                    )}
                  </div>
                </div>
              </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
