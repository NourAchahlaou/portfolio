import { useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { Trash2, Edit3, Save, X } from 'lucide-react';
import { useAsync } from '../../hooks/useAsync.js';

/**
 * Generic CRUD tab.
 * @param {Object} props
 * @param {Function} props.fetchFn      - () => Promise<T[]>
 * @param {Function} props.createFn     - (data) => Promise
 * @param {Function} props.updateFn     - (id, data) => Promise
 * @param {Function} props.deleteFn     - (id) => Promise
 * @param {Object}   props.emptyForm    - initial form state
 * @param {Function} props.toPayload    - (form) => apiPayload (transform before submit)
 * @param {Function} props.toForm       - (item) => formState (transform for edit)
 * @param {Function} props.renderForm   - ({ form, setField }) => JSX
 * @param {Function} props.renderRow    - (item) => JSX (summary row)
 * @param {string}   props.accentColor
 */
export default function CrudTab({ fetchFn, createFn, updateFn, deleteFn, emptyForm, toPayload, toForm, renderForm, renderRow, accentColor = 'var(--accent)' }) {
  const { data, loading, refetch } = useAsync(fetchFn);
  const items = data || [];

  const [form,    setForm]    = useState(emptyForm);
  const [editing, setEditing] = useState(null); // _id or null

  const setField = (key) => (e) => setForm(f => ({ ...f, [key]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));

  const reset = () => { setForm(emptyForm); setEditing(null); };

  const handleSubmit = async () => {
    try {
      const payload = toPayload ? toPayload(form) : form;
      if (editing) { await updateFn(editing, payload); toast.success('Updated'); }
      else         { await createFn(payload);           toast.success('Created'); }
      reset();
      refetch();
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Error saving');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this item?')) return;
    try { await deleteFn(id); toast.success('Deleted'); refetch(); }
    catch (err) { toast.error(err?.response?.data?.message || 'Error deleting'); }
  };

  const handleEdit = (item) => {
    setEditing(item._id);
    setForm(toForm ? toForm(item) : { ...item });
  };

  return (
    <div>
      {/* Form card */}
      <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 3, padding: '1.5rem', marginBottom: '1.5rem' }}>
        <p style={{ fontFamily: 'var(--mono)', fontSize: '0.65rem', color: accentColor, letterSpacing: '0.15em', marginBottom: '1rem' }}>
          {editing ? '// edit item' : '// new item'}
        </p>

        {renderForm({ form, setField })}

        <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
          <button onClick={handleSubmit} className="btn" style={{ borderColor: accentColor, color: accentColor }}>
            <Save size={13} /> {editing ? 'update' : 'create'}
          </button>
          {editing && (
            <button onClick={reset} className="btn">
              <X size={13} /> cancel
            </button>
          )}
        </div>
      </div>

      {/* Item list */}
      {loading && <p style={{ fontFamily: 'var(--mono)', fontSize: '0.75rem', color: 'var(--txt3)' }}>loading…</p>}
      {items.map(item => (
        <motion.div key={item._id}
          initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
          style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 3, padding: '1rem 1.25rem', marginBottom: '0.6rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}
        >
          <div style={{ flex: 1, minWidth: 0 }}>{renderRow(item)}</div>
          <div style={{ display: 'flex', gap: '0.4rem', flexShrink: 0 }}>
            <button onClick={() => handleEdit(item)} className="btn" style={{ padding: '0.35rem', border: '1px solid var(--border)' }}><Edit3 size={13} /></button>
            <button onClick={() => handleDelete(item._id)} className="btn btn-danger" style={{ padding: '0.35rem' }}><Trash2 size={13} /></button>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
