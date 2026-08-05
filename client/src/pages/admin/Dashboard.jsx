import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { LogOut, Database } from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';
import { portfolioApi } from '../../api/index.js';
import ProjectsTab   from './ProjectsTab.jsx';
import ExperienceTab from './ExperienceTab.jsx';
import SkillsTab     from './SkillsTab.jsx';
import MessagesTab   from './MessagesTab.jsx';

const TABS = [
  { id: 'projects',   label: 'Projects',   color: 'var(--accent)'  },
  { id: 'experience', label: 'Experience', color: 'var(--accent3)' },
  { id: 'skills',     label: 'Skills',     color: 'var(--accent4)' },
  { id: 'messages',   label: 'Messages',   color: 'var(--accent2)' },
];

export default function Dashboard() {
  const { user, logout } = useAuth();
  const nav = useNavigate();
  const [tab, setTab]       = useState('projects');
  const [seeding, setSeeding] = useState(false);

  const handleSeed = async () => {
    if (!window.confirm('This will replace all existing portfolio data with CV seed data. Continue?')) return;
    setSeeding(true);
    try { await portfolioApi.seed(); toast.success('Portfolio seeded from CV'); }
    catch (e) { toast.error(e?.response?.data?.message || 'Seed failed'); }
    finally { setSeeding(false); }
  };

  const handleLogout = () => { logout(); nav('/admin'); };

  const activeColor = TABS.find(t => t.id === tab)?.color || 'var(--accent)';

  return (
    <div style={{ minHeight: 'var(--vh100)', background: 'var(--bg)', display: 'flex', flexDirection: 'column' }}>

      {/* Header */}
      <header className="admin-header" style={{ background: 'var(--bg2)', borderBottom: '1px solid var(--border)', padding: '0.6rem 1.25rem', minHeight: 56, display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.6rem', flexShrink: 0 }}>
        <div>
          <span style={{ fontFamily: 'var(--mono)', fontSize: '0.62rem', color: 'var(--txt3)', marginRight: '0.75rem' }}>// admin</span>
          <span style={{ fontFamily: 'var(--mono)', fontSize: '0.8rem', color: activeColor, transition: 'color 0.2s' }}>portfolio cms</span>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <span style={{ fontFamily: 'var(--mono)', fontSize: '0.62rem', color: 'var(--txt3)', marginRight: '0.5rem' }}>{user?.username}</span>
          <button onClick={handleSeed} disabled={seeding} className="btn" style={{ fontSize: '0.65rem', padding: '0.35rem 0.9rem', borderColor: 'rgba(176,110,255,0.4)', color: 'var(--accent4)' }}>
            <Database size={12} /> {seeding ? 'seeding…' : 'seed from cv'}
          </button>
          <a href="/" className="btn" style={{ fontSize: '0.65rem', padding: '0.35rem 0.9rem' }}>view site</a>
          <button onClick={handleLogout} className="btn btn-danger" style={{ fontSize: '0.65rem', padding: '0.35rem 0.9rem' }}>
            <LogOut size={12} /> logout
          </button>
        </div>
      </header>

      {/* Tab bar */}
      <nav style={{ background: 'var(--bg2)', borderBottom: '1px solid var(--border)', display: 'flex', padding: '0 1.25rem', overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
        {TABS.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)}
            style={{
              padding: '0.9rem 1.1rem', background: 'none', border: 'none', cursor: 'pointer',
              fontFamily: 'var(--mono)', fontSize: '0.68rem', letterSpacing: '0.08em', whiteSpace: 'nowrap', flexShrink: 0,
              color: tab === t.id ? t.color : 'var(--txt3)',
              borderBottom: `2px solid ${tab === t.id ? t.color : 'transparent'}`,
              transition: 'all 0.15s',
            }}
          >{t.label}</button>
        ))}
      </nav>

      {/* Content */}
      <main style={{ flex: 1, overflow: 'auto', padding: '1.5rem 1.25rem' }}>
        <div style={{ maxWidth: 860, margin: '0 auto' }}>
          <AnimatePresence mode="wait">
            <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
              {tab === 'projects'   && <ProjectsTab />}
              {tab === 'experience' && <ExperienceTab />}
              {tab === 'skills'     && <SkillsTab />}
              {tab === 'messages'   && <MessagesTab />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
