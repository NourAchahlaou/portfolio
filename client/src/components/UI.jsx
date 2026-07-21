import { motion } from 'framer-motion';

// Animated section header used by every public section
export function SectionHeader({ tag, heading, sub, accentColor = 'var(--accent)' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <p className="sec-tag">{tag}</p>
      <h2
        className="heading"
        style={{ marginBottom: sub ? '1rem' : '3rem' }}
        dangerouslySetInnerHTML={{ __html: heading.replace(/\*(.*?)\*/g, `<em style="font-style:italic;color:${accentColor}">$1</em>`) }}
      />
      {sub && (
        <p style={{ color: 'var(--txt2)', maxWidth: 480, lineHeight: 1.8, marginBottom: '3rem', fontSize: '0.95rem' }}>
          {sub}
        </p>
      )}
    </motion.div>
  );
}

// Skeleton rows while data loads
export function LoadingRows({ count = 3 }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} style={{
          height: 80, borderRadius: 3,
          background: `linear-gradient(90deg, var(--bg2) 0%, var(--surface) 50%, var(--bg2) 100%)`,
          backgroundSize: '200% 100%',
          animation: 'shimmer 1.5s infinite',
          animationDelay: `${i * 0.1}s`,
        }} />
      ))}
      <style>{`@keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }`}</style>
    </div>
  );
}

// Empty / error fallback
export function EmptyState({ message = '// no data — seed from admin panel' }) {
  return (
    <p style={{ fontFamily: 'var(--mono)', fontSize: '0.8rem', color: 'var(--txt3)', padding: '2rem 0' }}>
      {message}
    </p>
  );
}

// Dot badge (traffic-light style)
export function TrafficLights() {
  return (
    <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
      {['#ff5f57', '#febc2e', '#28c840'].map(c => (
        <div key={c} style={{ width: 11, height: 11, borderRadius: '50%', background: c, opacity: 0.85 }} />
      ))}
    </div>
  );
}
