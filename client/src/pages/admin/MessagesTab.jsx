import { useAsync } from '../../hooks/useAsync.js';
import { contactApi } from '../../api/index.js';

export default function MessagesTab() {
  const { data, loading, refetch } = useAsync(() => contactApi.getAll().then(r => r.data));
  const messages = data || [];

  const handleMarkRead = async (id) => {
    await contactApi.markRead(id);
    refetch();
  };

  if (loading) return <p style={{ fontFamily: 'var(--mono)', fontSize: '0.75rem', color: 'var(--txt3)' }}>loading…</p>;
  if (!messages.length) return <p style={{ fontFamily: 'var(--mono)', fontSize: '0.75rem', color: 'var(--txt3)' }}>// no messages yet</p>;

  return (
    <div>
      {messages.map(msg => (
        <div key={msg._id}
          style={{ background: 'var(--bg2)', border: `1px solid ${msg.read ? 'var(--border)' : 'rgba(232,255,110,0.2)'}`, borderRadius: 3, padding: '1.25rem', marginBottom: '0.75rem', opacity: msg.read ? 0.6 : 1 }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem', gap: '1rem' }}>
            <div>
              <span style={{ fontFamily: 'var(--mono)', fontSize: '0.75rem', color: 'var(--txt)' }}>{msg.name}</span>
              <span style={{ fontFamily: 'var(--mono)', fontSize: '0.65rem', color: 'var(--txt3)', marginLeft: '0.75rem' }}>{msg.email}</span>
            </div>
            <span style={{ fontFamily: 'var(--mono)', fontSize: '0.6rem', flexShrink: 0, color: msg.read ? 'var(--txt3)' : 'var(--accent)', padding: '0.2rem 0.5rem', border: `1px solid ${msg.read ? 'var(--border)' : 'rgba(232,255,110,0.3)'}`, borderRadius: 2 }}>
              {msg.read ? 'read' : '● unread'}
            </span>
          </div>
          {msg.subject && <p style={{ fontFamily: 'var(--mono)', fontSize: '0.68rem', color: 'var(--accent4)', marginBottom: '0.5rem' }}>{msg.subject}</p>}
          <p style={{ fontSize: '0.85rem', color: 'var(--txt2)', lineHeight: 1.6, marginBottom: '0.75rem' }}>{msg.body}</p>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: 'var(--mono)', fontSize: '0.58rem', color: 'var(--txt3)' }}>
              {new Date(msg.createdAt).toLocaleString()}
            </span>
            {!msg.read && (
              <button onClick={() => handleMarkRead(msg._id)} className="btn" style={{ fontSize: '0.62rem', padding: '0.25rem 0.75rem' }}>
                mark read
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
