import { useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { contactApi } from '../api/index.js';
import { SectionHeader } from './UI.jsx';

const INITIAL = { name: '', email: '', subject: '', body: '' };

export default function Contact() {
  const [form,    setForm]    = useState(INITIAL);
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.body.trim()) {
      toast.error('Please fill in all required fields');
      return;
    }
    setLoading(true);
    try {
      await contactApi.send(form);
      toast.success("Message sent — I'll reply within 24h");
      setForm(INITIAL);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHeader
          tag="contact"
          heading="Let's *work together*"
          sub="Open to full-time remote roles and freelance projects. I typically respond within a day."
        />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: '5rem', alignItems: 'start' }}>

          {/* Info */}
          <motion.div initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            {[
              { label: 'email',    value: 'achahlaou.nour@gmail.com',             href: 'mailto:achahlaou.nour@gmail.com' },
              { label: 'phone',    value: '+216 28 698 666',                        href: 'tel:+21628698666' },
              { label: 'github',   value: 'NourAchahlaou',                          href: 'https://github.com/NourAchahlaou' },
              { label: 'linkedin', value: 'nour-achahlaou',                         href: 'https://linkedin.com/in/nour-achahlaou-96746227b' },
            ].map(({ label, value, href }) => (
              <div key={label} style={{ marginBottom: '1.5rem', paddingBottom: '1.5rem', borderBottom: '1px solid var(--border)' }}>
                <p style={{ fontFamily: 'var(--mono)', fontSize: '0.58rem', color: 'var(--txt3)', letterSpacing: '0.15em', marginBottom: '0.35rem' }}>{label}</p>
                <a href={href} target="_blank" rel="noreferrer"
                  style={{ fontFamily: 'var(--mono)', fontSize: '0.82rem', color: 'var(--txt)', textDecoration: 'none', transition: 'color 0.15s' }}
                  onMouseEnter={e => e.target.style.color = 'var(--accent)'}
                  onMouseLeave={e => e.target.style.color = 'var(--txt)'}
                >{value}</a>
              </div>
            ))}

            {/* Availability pulse */}
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', padding: '0.6rem 1rem', border: '1px solid rgba(232,255,110,0.25)', borderRadius: 3, background: 'rgba(232,255,110,0.05)' }}>
              <motion.div
                animate={{ opacity: [1, 0.3, 1] }} transition={{ repeat: Infinity, duration: 2 }}
                style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--accent)', flexShrink: 0 }}
              />
              <span style={{ fontFamily: 'var(--mono)', fontSize: '0.7rem', color: 'var(--accent)' }}>available for hire</span>
            </div>
          </motion.div>

          {/* Form */}
          <motion.form onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
          >
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <span style={{ fontFamily: 'var(--mono)', fontSize: '0.58rem', color: 'var(--txt3)', letterSpacing: '0.15em' }}>name *</span>
                <input value={form.name} onChange={set('name')} placeholder="Jane Smith" className="input" />
              </label>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <span style={{ fontFamily: 'var(--mono)', fontSize: '0.58rem', color: 'var(--txt3)', letterSpacing: '0.15em' }}>email *</span>
                <input type="email" value={form.email} onChange={set('email')} placeholder="jane@company.com" className="input" />
              </label>
            </div>
            <label style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <span style={{ fontFamily: 'var(--mono)', fontSize: '0.58rem', color: 'var(--txt3)', letterSpacing: '0.15em' }}>subject</span>
              <input value={form.subject} onChange={set('subject')} placeholder="Job offer / Freelance project / …" className="input" />
            </label>
            <label style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <span style={{ fontFamily: 'var(--mono)', fontSize: '0.58rem', color: 'var(--txt3)', letterSpacing: '0.15em' }}>message *</span>
              <textarea value={form.body} onChange={set('body')} rows={5} placeholder="Tell me about the role or project…" className="input" />
            </label>
            <button type="submit" disabled={loading} className="btn btn-primary" style={{ alignSelf: 'flex-start', opacity: loading ? 0.7 : 1, transition: 'opacity 0.15s' }}>
              {loading ? 'sending…' : 'send message →'}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
