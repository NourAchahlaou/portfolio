import { portfolioApi } from '../../api/index.js';
import CrudTab from './CrudTab.jsx';
import { Field, Input, Textarea } from './FormFields.jsx';

const EMPTY = { company: '', role: '', period: '', location: '', bullets: '', tech: '' };

export default function ExperienceTab() {
  return (
    <CrudTab
      fetchFn={() => portfolioApi.getExperience().then(r => r.data)}
      createFn={(data) => portfolioApi.createExp(data)}
      updateFn={(id, data) => portfolioApi.updateExp(id, data)}
      deleteFn={(id) => portfolioApi.deleteExp(id)}
      emptyForm={EMPTY}
      accentColor="var(--accent3)"
      toPayload={(form) => ({
        ...form,
        bullets: form.bullets.split('\n').map(b => b.trim()).filter(Boolean),
        tech:    form.tech.split(',').map(t => t.trim()).filter(Boolean),
      })}
      toForm={(item) => ({
        ...item,
        bullets: item.bullets?.join('\n') || '',
        tech:    item.tech?.join(', ') || '',
      })}
      renderForm={({ form, setField }) => (
        <>
          <Field label="company *"><Input value={form.company} onChange={setField('company')} placeholder="Company name" /></Field>
          <Field label="role *"><Input value={form.role} onChange={setField('role')} placeholder="Your role / title" /></Field>
          <Field label="period"><Input value={form.period} onChange={setField('period')} placeholder="2024/05 – 2024/08" /></Field>
          <Field label="location"><Input value={form.location} onChange={setField('location')} placeholder="Remote / Tunis, Tunisia" /></Field>
          <Field label="bullet points (one per line)"><Textarea value={form.bullets} onChange={setField('bullets')} placeholder={"Shipped X feature...\nReduced latency by Y%..."} rows={4} /></Field>
          <Field label="tech (comma-separated)"><Input value={form.tech} onChange={setField('tech')} placeholder="React, FastAPI, Docker…" /></Field>
        </>
      )}
      renderRow={(item) => (
        <>
          <p style={{ fontFamily: 'var(--mono)', fontSize: '0.78rem', color: 'var(--accent3)', marginBottom: '0.2rem' }}>{item.company}</p>
          <p style={{ fontFamily: 'var(--mono)', fontSize: '0.7rem', color: 'var(--txt2)', marginBottom: '0.1rem' }}>{item.role}</p>
          <p style={{ fontFamily: 'var(--mono)', fontSize: '0.62rem', color: 'var(--txt3)' }}>{item.period}</p>
        </>
      )}
    />
  );
}
