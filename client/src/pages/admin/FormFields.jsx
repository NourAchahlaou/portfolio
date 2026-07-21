// Tiny form input wrappers for admin forms
export function Field({ label, children }) {
  return (
    <div style={{ marginBottom: '0.6rem' }}>
      <label style={{ display: 'block', fontFamily: 'var(--mono)', fontSize: '0.58rem', color: 'var(--txt3)', letterSpacing: '0.15em', marginBottom: '0.35rem' }}>
        {label}
      </label>
      {children}
    </div>
  );
}

export function Input({ value, onChange, placeholder, type = 'text' }) {
  return <input type={type} value={value} onChange={onChange} placeholder={placeholder} className="input" style={{ marginBottom: 0 }} />;
}

export function Textarea({ value, onChange, placeholder, rows = 3 }) {
  return <textarea value={value} onChange={onChange} placeholder={placeholder} rows={rows} className="input" style={{ marginBottom: 0 }} />;
}

export function Checkbox({ checked, onChange, label }) {
  return (
    <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'var(--mono)', fontSize: '0.7rem', color: 'var(--txt2)', cursor: 'pointer' }}>
      <input type="checkbox" checked={checked} onChange={onChange} />
      {label}
    </label>
  );
}
