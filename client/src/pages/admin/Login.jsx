import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext.jsx';
import { TrafficLights } from '../../components/UI.jsx';

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [form,    setForm]    = useState({ username: '', password: '' });
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(form.username, form.password);
      nav('/admin/dashboard');
    } catch {
      toast.error('Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: 'var(--vh100)', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'var(--bg)', padding: '1.25rem',
      backgroundImage: 'linear-gradient(rgba(232,255,110,0.025) 1px,transparent 1px),linear-gradient(90deg,rgba(232,255,110,0.025) 1px,transparent 1px)',
      backgroundSize: '60px 60px',
    }}>
      <motion.div
        initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
        style={{ width: '100%', maxWidth: 380 }}
      >
        <div className="editor-chrome">
          <TrafficLights />
          <span style={{ fontFamily: 'var(--mono)', fontSize: '0.62rem', color: 'var(--txt3)', marginLeft: '0.5rem' }}>admin.access</span>
        </div>
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderTop: 'none', borderRadius: '0 0 4px 4px', padding: '2rem' }}>
          <p style={{ fontFamily: 'var(--mono)', fontSize: '0.62rem', color: 'var(--txt3)', marginBottom: '0.4rem', letterSpacing: '0.15em' }}>
            // admin panel
          </p>
          <h1 style={{ fontFamily: 'var(--serif)', fontSize: '1.8rem', fontWeight: 400, color: 'var(--txt)', marginBottom: '2rem' }}>
            Sign <em style={{ color: 'var(--accent)', fontStyle: 'italic' }}>in</em>
          </h1>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <label style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <span style={{ fontFamily: 'var(--mono)', fontSize: '0.58rem', color: 'var(--txt3)', letterSpacing: '0.15em' }}>username</span>
              <input value={form.username} onChange={set('username')} placeholder="nour" className="input" autoComplete="username" />
            </label>
            <label style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <span style={{ fontFamily: 'var(--mono)', fontSize: '0.58rem', color: 'var(--txt3)', letterSpacing: '0.15em' }}>password</span>
              <input type="password" value={form.password} onChange={set('password')} placeholder="••••••••" className="input" autoComplete="current-password" />
            </label>
            <button type="submit" disabled={loading} className="btn btn-primary" style={{ justifyContent: 'center', marginTop: '0.25rem', opacity: loading ? 0.7 : 1 }}>
              {loading ? 'authenticating…' : 'enter →'}
            </button>
          </form>

          <p style={{ fontFamily: 'var(--mono)', fontSize: '0.58rem', color: 'var(--txt3)', marginTop: '1.5rem', textAlign: 'center', lineHeight: 1.8 }}>
            first time? POST /api/auth/seed<br />to create your admin account
          </p>
        </div>
      </motion.div>
    </div>
  );
}
