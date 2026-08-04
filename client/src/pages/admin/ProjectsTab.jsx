import { portfolioApi } from '../../api/index.js';
import CrudTab from './CrudTab.jsx';
import { Field, Input, Textarea, Checkbox } from './FormFields.jsx';

const EMPTY = { title: '', title_fr: '', description: '', description_fr: '', tech: '', github: '', live: '', image: '', video: '', featured: false };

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
          <Field label="title (français)"><Input value={form.title_fr} onChange={setField('title_fr')} placeholder="Titre du projet" /></Field>
          <Field label="description *"><Textarea value={form.description} onChange={setField('description')} placeholder="What this project does" rows={2} /></Field>
          <Field label="description (français)"><Textarea value={form.description_fr} onChange={setField('description_fr')} placeholder="Ce que fait ce projet" rows={2} /></Field>
          <Field label="tech (comma-separated)"><Input value={form.tech} onChange={setField('tech')} placeholder="React, Node.js, Docker…" /></Field>
          <Field label="github url"><Input value={form.github} onChange={setField('github')} placeholder="https://github.com/…" /></Field>
          <Field label="live url"><Input value={form.live} onChange={setField('live')} placeholder="https://…" /></Field>
          <Field label="cover image url"><Input value={form.image} onChange={setField('image')} placeholder="/projects/name.jpg or https://…" /></Field>
          <Field label="demo video url (mp4/webm, plays on hover)"><Input value={form.video} onChange={setField('video')} placeholder="/projects/name.mp4 or https://…" /></Field>
          {form.image && !form.video && (
            <img src={form.image} alt="" style={{ width: '100%', maxHeight: 140, objectFit: 'cover', borderRadius: 2, border: '1px solid var(--border)', marginBottom: '0.6rem' }} />
          )}
          <Checkbox checked={form.featured} onChange={setField('featured')} label="Featured project" />
        </>
      )}
      renderRow={(item) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          {item.image && (
            <img src={item.image} alt="" style={{ width: 44, height: 44, objectFit: 'cover', borderRadius: 2, border: '1px solid var(--border)', flexShrink: 0 }} />
          )}
          <div>
            <p style={{ fontFamily: 'var(--mono)', fontSize: '0.78rem', color: 'var(--txt)', marginBottom: '0.2rem' }}>{item.title}</p>
            <p style={{ fontFamily: 'var(--mono)', fontSize: '0.65rem', color: 'var(--txt3)' }}>{item.tech?.join(' · ')}</p>
          </div>
        </div>
      )}
    />
  );
}
