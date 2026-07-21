import { portfolioApi } from '../../api/index.js';
import CrudTab from './CrudTab.jsx';
import { Field, Input } from './FormFields.jsx';

const EMPTY = { category: '', items: '' };

export default function SkillsTab() {
  return (
    <CrudTab
      fetchFn={() => portfolioApi.getSkills().then(r => r.data)}
      createFn={(data) => portfolioApi.createSkill(data)}
      updateFn={(id, data) => portfolioApi.updateSkill(id, data)}
      deleteFn={(id) => portfolioApi.deleteSkill(id)}
      emptyForm={EMPTY}
      accentColor="var(--accent4)"
      toPayload={(form) => ({
        ...form,
        items: form.items.split(',').map(t => t.trim()).filter(Boolean),
      })}
      toForm={(item) => ({
        ...item,
        items: item.items?.join(', ') || '',
      })}
      renderForm={({ form, setField }) => (
        <>
          <Field label="category *"><Input value={form.category} onChange={setField('category')} placeholder="Frontend, Backend, DevOps…" /></Field>
          <Field label="skills (comma-separated)"><Input value={form.items} onChange={setField('items')} placeholder="React, Vue, Angular…" /></Field>
        </>
      )}
      renderRow={(item) => (
        <>
          <p style={{ fontFamily: 'var(--mono)', fontSize: '0.72rem', color: 'var(--accent4)', marginBottom: '0.25rem' }}>{item.category}</p>
          <p style={{ fontFamily: 'var(--mono)', fontSize: '0.65rem', color: 'var(--txt3)' }}>{item.items?.join(' · ')}</p>
        </>
      )}
    />
  );
}
