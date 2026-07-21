import { useState } from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from './UI.jsx';

export default function About() {
  const [imgOk, setImgOk] = useState(true);

  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeader tag="about" heading="A bit about me" />

        <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: '3rem', alignItems: 'start' }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {imgOk ? (
              <img
                src="\public\image.png"
                alt="Nour Achahlaou"
                onError={() => setImgOk(false)}
                style={{
                  width: '100%', aspectRatio: '5 / 6', objectFit: 'cover',
                  borderRadius: 4, border: '1px solid var(--border)',
                  filter: 'grayscale(35%)',
                }}
              />
            ) : (
              <div style={{
                width: '100%', aspectRatio: '5 / 6', borderRadius: 4,
                border: '1px solid var(--border)', background: 'var(--surface)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'var(--serif)', fontSize: '2.5rem', color: 'var(--accent)',
              }}>
                NA
              </div>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            style={{ maxWidth: 560 }}
          >
            <p style={{ color: 'var(--txt2)', lineHeight: 1.85, fontSize: '0.95rem', marginBottom: '1.25rem' }}>
              I finished my engineering degree at ESPRIT in December 2025. My background is
              computer vision — I trained and shipped YOLOv8 inspection models at Airbus Atlantic,
              tuned to run on a 4&nbsp;GB T600 GPU on the factory floor — but in practice I end up
              owning the full stack: FastAPI or Spring Boot underneath, React or Next.js on top,
              Docker and Kubernetes to actually ship it.
            </p>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
