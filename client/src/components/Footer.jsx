export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid var(--border)', padding: '1.75rem 2rem', display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', gap: '1rem' }}>
      <span style={{ fontFamily: 'var(--mono)', fontSize: '0.62rem', color: 'var(--txt3)' }}>© {new Date().getFullYear()} Nour Achahlaou</span>
      <span style={{ fontFamily: 'var(--mono)', fontSize: '0.62rem', color: 'var(--txt3)', textAlign: 'center' }}>React · Express · MongoDB</span>
      <span style={{ fontFamily: 'var(--mono)', fontSize: '0.62rem', color: 'var(--txt3)', textAlign: 'right' }}>
        Tunis, TN · <span style={{ color: 'var(--accent)' }}>open to remote</span>
      </span>
    </footer>
  );
}
