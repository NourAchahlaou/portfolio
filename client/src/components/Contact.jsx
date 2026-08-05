import { useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { Clock, MapPin, Sparkles } from 'lucide-react';
import { contactApi } from '../api/index.js';
import { SectionHeader } from './UI.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';

const INITIAL = { name: '', email: '', subject: '', body: '' };

export default function Contact() {
  const { t } = useLanguage();
  const [form,    setForm]    = useState(INITIAL);
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.body.trim()) {
      toast.error(t.contact.toastMissing);
      return;
    }
    setLoading(true);
    try {
      await contactApi.send(form);
      toast.success(t.contact.toastSuccess);
      setForm(INITIAL);
    } catch (err) {
      toast.error(err.response?.data?.message || t.contact.toastError);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="section" style={{ position: 'relative' }}>
      <div className="container">
        <SectionHeader
          tag={t.contact.tag}
          heading={t.contact.heading}
          sub={t.contact.sub}
        />

        {/* Textured panel behind both cards */}
        <div style={{
          position: 'relative', borderRadius: 8, overflow: 'hidden',
          border: '1px solid var(--border)', background: 'var(--bg2)',
          padding: 'clamp(1.5rem, 4vw, 3.5rem)',
        }}>
          <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none',
            backgroundImage: 'linear-gradient(rgba(232,255,110,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(232,255,110,0.03) 1px,transparent 1px)',
            backgroundSize: '48px 48px',
            maskImage: 'radial-gradient(ellipse 80% 80% at 30% 30%, black, transparent)',
          }} />
          <div style={{ position: 'absolute', width: 420, height: 420, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(232,255,110,0.06) 0%, transparent 65%)',
            bottom: '-15%', left: '-10%', pointerEvents: 'none',
          }} />

          <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: '2rem', alignItems: 'center' }}>

            {/* Info card */}
            <motion.div initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              style={{ background: 'var(--surface)', border: '1px solid var(--border-hi)', borderRadius: 6, padding: '1.75rem', boxShadow: '0 20px 50px -20px rgba(0,0,0,0.5)' }}
            >
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem', marginBottom: '1.75rem' }}>
                {[
                  { Icon: Clock,    label: t.contact.badge1 },

                ].map(({ Icon, label }) => (
                  <div key={label} style={{
                    display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '0.4rem',
                    padding: '0.75rem 0.4rem', border: '1px solid var(--border)', borderRadius: 4, background: 'var(--bg2)',
                  }}>
                    <Icon size={16} color="var(--accent)" />
                    <span style={{ fontFamily: 'var(--mono)', fontSize: '0.6rem', color: 'var(--txt2)', lineHeight: 1.4 }}>{label}</span>
                  </div>
                ))}
              </div>

              {[
                { label: t.contact.labelEmail,    value: 'achahlaou.nour@gmail.com',             href: 'mailto:achahlaou.nour@gmail.com' },
                { label: t.contact.labelPhone,    value: '+216 28 698 666',                        href: 'tel:+21628698666' },
                { label: t.contact.labelGithub,   value: 'NourAchahlaou',                          href: 'https://github.com/NourAchahlaou' },
                { label: t.contact.labelLinkedin, value: 'nour-achahlaou',                         href: 'https://linkedin.com/in/nour-achahlaou-96746227b' },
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
                <span style={{ fontFamily: 'var(--mono)', fontSize: '0.7rem', color: 'var(--accent)' }}>{t.hero.available}</span>
              </div>
            </motion.div>

            {/* Form card */}
            <motion.form onSubmit={handleSubmit}
              initial={{ opacity: 0, x: 16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              style={{ display: 'flex', flexDirection: 'column', gap: '1rem', background: 'var(--surface)', border: '1px solid var(--border-hi)', borderRadius: 6, padding: '1.75rem', boxShadow: '0 20px 50px -20px rgba(0,0,0,0.5)' }}
            >
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <label style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <span style={{ fontFamily: 'var(--mono)', fontSize: '0.58rem', color: 'var(--txt3)', letterSpacing: '0.15em' }}>{t.contact.formName}</span>
                  <input value={form.name} onChange={set('name')} placeholder={t.contact.placeholderName} className="input" />
                </label>
                <label style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <span style={{ fontFamily: 'var(--mono)', fontSize: '0.58rem', color: 'var(--txt3)', letterSpacing: '0.15em' }}>{t.contact.formEmail}</span>
                  <input type="email" value={form.email} onChange={set('email')} placeholder={t.contact.placeholderEmail} className="input" />
                </label>
              </div>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <span style={{ fontFamily: 'var(--mono)', fontSize: '0.58rem', color: 'var(--txt3)', letterSpacing: '0.15em' }}>{t.contact.formSubject}</span>
                <input value={form.subject} onChange={set('subject')} placeholder={t.contact.placeholderSubject} className="input" />
              </label>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <span style={{ fontFamily: 'var(--mono)', fontSize: '0.58rem', color: 'var(--txt3)', letterSpacing: '0.15em' }}>{t.contact.formMessage}</span>
                <textarea value={form.body} onChange={set('body')} rows={5} placeholder={t.contact.placeholderMessage} className="input" />
              </label>
              <button type="submit" disabled={loading} className="btn btn-primary" style={{ alignSelf: 'flex-start', opacity: loading ? 0.7 : 1, transition: 'opacity 0.15s' }}>
                {loading ? t.contact.sending : t.contact.submit}
              </button>
            </motion.form>
          </div>
        </div>
      </div>
    </section>
  );
}
