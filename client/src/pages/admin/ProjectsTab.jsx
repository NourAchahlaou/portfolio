import { portfolioApi } from '../../api/index.js';
import CrudTab from './CrudTab.jsx';
import { Field, Input, Textarea, Checkbox } from './FormFields.jsx';

const EMPTY = { title: '', description: '', tech: '', github: '', live: '', featured: false };

export default function ProjectsTab() {
  return (
    <CrudTab
      fetchFn={() => portfolioApi.getProjects().then(r => r.data)}
      createFn={(data) => portfolioApi.createProject(data)}
      updateFn={(id, data) => portfolioApi.updateProject(id, data)}
      deleteFn={(id) => portfolioApi.deleteProject(id)}
      emptyForm={EMPTY}
      accentColor="var(--accent)"
      toPayload={(form) => ({
        ...form,
        tech: form.tech.split(',').map(t => t.trim()).filter(Boolean),
      })}
      toForm={(item) => ({
        ...item,
        tech: item.tech?.join(', ') || '',
      })}
      renderForm={({ form, setField }) => (
        <>
          <Field label="title *"><Input value={form.title} onChange={setField('title')} placeholder="Project title" /></Field>
          <Field label="description *"><Textarea value={form.description} onChange={setField('description')} placeholder="What this project does" rows={2} /></Field>
          <Field label="tech (comma-separated)"><Input value={form.tech} onChange={setField('tech')} placeholder="React, Node.js, Docker…" /></Field>
          <Field label="github url"><Input value={form.github} onChange={setField('github')} placeholder="https://github.com/…" /></Field>
          <Field label="live url"><Input value={form.live} onChange={setField('live')} placeholder="https://…" /></Field>
          <Checkbox checked={form.featured} onChange={setField('featured')} label="Featured project" />
        </>
      )}
      renderRow={(item) => (
        <>
          <p style={{ fontFamily: 'var(--mono)', fontSize: '0.78rem', color: 'var(--txt)', marginBottom: '0.2rem' }}>{item.title}</p>
          <p style={{ fontFamily: 'var(--mono)', fontSize: '0.65rem', color: 'var(--txt3)' }}>{item.tech?.join(' · ')}</p>
        </>
      )}
    />
  );
}
