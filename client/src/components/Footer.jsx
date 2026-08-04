import { useLanguage } from '../context/LanguageContext.jsx';

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer style={{ borderTop: '1px solid var(--border)', padding: '1.75rem 2rem', display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', gap: '1rem' }}>
      <span style={{ fontFamily: 'var(--mono)', fontSize: '0.62rem', color: 'var(--txt3)' }}>© {new Date().getFullYear()} Nour Achahlaou</span>
      <span style={{ fontFamily: 'var(--mono)', fontSize: '0.62rem', color: 'var(--txt3)', textAlign: 'center' }}></span>
      <span style={{ fontFamily: 'var(--mono)', fontSize: '0.62rem', color: 'var(--txt3)', textAlign: 'right' }}>
        {t.footer.location} · <span style={{ color: 'var(--accent)' }}>{t.footer.remote}</span>
      </span>
    </footer>
  );
}
