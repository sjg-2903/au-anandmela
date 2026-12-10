import { useRef, useState, type ReactNode } from 'react';
import { useContent } from '../store';
import { REGIONS } from '../data/regions';
import { DEFAULT_CONTENT, GALLERY_CATEGORIES, type Content } from '../data/content';

/* ------------ helpers ------------ */
function fileToDataUrl(file: File, max = 900): Promise<string> {
  return new Promise((res, rej) => {
    const fr = new FileReader();
    fr.onerror = rej;
    fr.onload = () => {
      const img = new Image();
      img.onload = () => {
        const k = Math.min(1, max / Math.max(img.width, img.height));
        const c = document.createElement('canvas');
        c.width = Math.round(img.width * k);
        c.height = Math.round(img.height * k);
        c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height);
        res(c.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = () => res(String(fr.result));
      img.src = String(fr.result);
    };
    fr.readAsDataURL(file);
  });
}

const inputCls = 'w-full rounded-xl border-[2.5px] border-ink bg-white px-3 py-2 font-semibold outline-none focus:border-rani';
function Field({ label, help, children }: { label: string; help?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="text-xs font-extrabold tracking-wider uppercase">{label}</span>
      <div className="mt-1">{children}</div>
      {help && <span className="text-xs font-semibold text-ink/60">{help}</span>}
    </label>
  );
}

type FieldDef = { key: string; label: string; type?: 'text' | 'textarea' | 'select' | 'image' | 'lines'; options?: { value: string; label: string }[]; help?: string };

function ListEditor<T extends object>({ items, onChange, fields, make, title, canAdd = true }: { items: T[]; onChange: (v: T[]) => void; fields: FieldDef[]; make?: () => object; title: (t: T) => string; canAdd?: boolean }) {
  const [i, setI] = useState(0);
  const idx = Math.min(i, items.length - 1);
  const it = items[idx] as Record<string, unknown> | undefined;
  const set = (k: string, v: unknown) => onChange(items.map((x, n) => (n === idx ? { ...x, [k]: v } : x)));
  return (
    <div className="grid gap-5 lg:grid-cols-[300px_1fr]">
      <div className="max-h-[70vh] overflow-y-auto rounded-2xl border-[3px] border-ink bg-white p-2">
        {canAdd && make && <button className="btn mb-2 w-full !py-2 text-sm" onClick={() => { onChange([...items, make() as T]); setI(items.length); }}>+ Add new</button>}
        <ul>
          {items.map((x, n) => (
            <li key={n}>
              <button onClick={() => setI(n)} className={`w-full truncate rounded-lg px-3 py-2 text-left text-sm font-bold ${n === idx ? 'bg-ink text-white' : 'hover:bg-[#fff3b0]'}`}>{title(x) || '(untitled)'}</button>
            </li>
          ))}
        </ul>
      </div>
      {it ? (
        <div className="space-y-4 rounded-2xl border-[3px] border-ink bg-white p-5">
          {fields.map((f) => {
            const val = it[f.key];
            return (
              <Field key={f.key} label={f.label} help={f.help}>
                {f.type === 'textarea' ? (
                  <textarea rows={3} className={inputCls} value={String(val ?? '')} onChange={(e) => set(f.key, e.target.value)} />
                ) : f.type === 'lines' ? (
                  <textarea rows={3} className={inputCls} value={Array.isArray(val) ? (val as string[]).join('\n') : ''} onChange={(e) => set(f.key, e.target.value.split('\n').filter((l) => l.trim()))} placeholder="One item per line" />
                ) : f.type === 'select' ? (
                  <select className={inputCls} value={String(val ?? '')} onChange={(e) => set(f.key, e.target.value)}>{f.options!.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}</select>
                ) : f.type === 'image' ? (
                  <div className="flex flex-wrap items-center gap-3">
                    {val ? <img src={String(val)} alt="" className="h-16 w-16 rounded-lg border-2 border-ink object-cover" /> : <span className="grid h-16 w-16 place-items-center rounded-lg border-2 border-dashed border-ink text-xs font-bold">none</span>}
                    <input className={`${inputCls} flex-1`} placeholder="Paste image URL…" value={String(val ?? '').startsWith('data:') ? '(uploaded image)' : String(val ?? '')} onChange={(e) => set(f.key, e.target.value)} />
                    <input type="file" accept="image/*" onChange={async (e) => { const file = e.target.files?.[0]; if (file) set(f.key, await fileToDataUrl(file)); }} className="text-sm font-bold" aria-label={`Upload ${f.label}`} />
                    {val ? <button className="chip" onClick={() => set(f.key, '')}>Remove</button> : null}
                  </div>
                ) : (
                  <input className={inputCls} value={String(val ?? '')} onChange={(e) => set(f.key, e.target.value)} />
                )}
              </Field>
            );
          })}
          {canAdd && <button className="chip !border-[#c0222f] !text-[#c0222f]" onClick={() => { if (confirm('Delete this entry?')) { onChange(items.filter((_, n) => n !== idx)); setI(0); } }}>Delete this entry</button>}
        </div>
      ) : <p className="font-bold">Nothing here yet.</p>}
    </div>
  );
}

const regionOpts = REGIONS.map((r) => ({ value: r.id, label: r.name }));
const TABS = ['Event', 'Clubs', 'States', 'Activities', 'Gallery', 'FAQs', 'Raw data'] as const;

export function Admin() {
  const { content, setContent, update, reset, edited } = useContent();
  const [tab, setTab] = useState<(typeof TABS)[number]>('Event');
  const [raw, setRaw] = useState('');
  const [msg, setMsg] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);
  const e = content.event;
  const setEv = (k: keyof Content['event'], v: string | string[]) => update('event', { ...e, [k]: v } as Content['event']);

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(content, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'anandmela-2026-content.json';
    a.click();
  };
  const importJson = async (file: File) => {
    try { setContent({ ...DEFAULT_CONTENT, ...JSON.parse(await file.text()) }); setMsg('Imported successfully.'); } catch { setMsg('That file is not valid JSON.'); }
  };

  const evField = (k: keyof Content['event'], label: string, help?: string, area = false) => (
    <Field label={label} help={help}>
      {area ? <textarea rows={3} className={inputCls} value={String(e[k])} onChange={(ev) => setEv(k, ev.target.value)} /> : <input className={inputCls} value={String(e[k])} onChange={(ev) => setEv(k, ev.target.value)} />}
    </Field>
  );

  return (
    <div className="min-h-screen bg-[#fff7e8] pb-20">
      <header className="sticky top-0 z-20 border-b-[3px] border-ink bg-[#2a1744] text-[#fff7e8]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div>
            <p className="font-display text-2xl">Anandmela 2026 · Content editor</p>
            <p className="text-xs font-semibold opacity-75">Changes save in this browser instantly. Export the JSON to share or back up.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a href="#top" onClick={() => { window.location.hash = ''; }} className="btn btn-ghost !px-4 !py-2 text-sm">← Back to website</a>
            <button className="btn !px-4 !py-2 text-sm" onClick={exportJson}>Export JSON</button>
            <button className="btn !px-4 !py-2 text-sm" onClick={() => fileRef.current?.click()}>Import JSON</button>
            <input ref={fileRef} type="file" accept="application/json" className="hidden" onChange={(ev) => ev.target.files?.[0] && importJson(ev.target.files[0])} />
            <button className="btn btn-ghost !px-4 !py-2 text-sm" onClick={() => { if (confirm('Reset everything to the default placeholder content?')) { reset(); setMsg('Reset to defaults.'); } }}>Reset</button>
          </div>
        </div>
      </header>
      <div className="mx-auto max-w-7xl px-4 pt-6">
        {msg && <p role="status" className="mb-4 rounded-xl border-2 border-ink bg-[#fff3b0] px-4 py-2 font-bold">{msg}</p>}
        <p className="mb-4 rounded-xl border-2 border-dashed border-ink bg-white px-4 py-2 text-sm font-semibold">{edited ? 'You have local edits.' : 'Showing default placeholder content.'} To publish edits for every visitor, export the JSON and copy its values into <code>src/data/content.ts</code> (or replace the file&apos;s defaults) before the next build.</p>
        <div className="flex flex-wrap gap-2" role="tablist">
          {TABS.map((t) => <button key={t} role="tab" aria-selected={tab === t} className="chip" aria-pressed={tab === t} onClick={() => { setTab(t); if (t === 'Raw data') setRaw(JSON.stringify(content, null, 2)); }}>{t}</button>)}
        </div>
        <div className="mt-6">
          {tab === 'Event' && (
            <div className="grid gap-4 rounded-2xl border-[3px] border-ink bg-white p-5 md:grid-cols-2">
              <Field label="Official date & time (enables countdown)" help="Leave blank until the date is officially confirmed. Format picks a local date and time."><input type="datetime-local" className={inputCls} value={e.date} onChange={(ev) => setEv('date', ev.target.value)} /></Field>
              {evField('dateLabel', 'Date as displayed', 'e.g. “Saturday, 14 February 2026” – only when confirmed')}
              {evField('timings', 'Timings')}
              {evField('venue', 'Venue')}
              {evField('registrationUrl', 'Registration link (URL)')}
              {evField('registrationNote', 'Registration note', undefined, true)}
              {evField('entry', 'Entry information', undefined, true)}
              {evField('campusMapUrl', 'Campus map link (URL)')}
              <Field label="Visitor guidelines" help="One guideline per line"><textarea rows={5} className={inputCls} value={e.guidelines.join('\n')} onChange={(ev) => setEv('guidelines', ev.target.value.split('\n').filter((l) => l.trim()))} /></Field>
              <div className="space-y-4">
                {evField('contactName', 'Contact name')}
                {evField('contactAddress', 'Contact address')}
                {evField('contactEmail', 'Contact email')}
                {evField('contactPhone', 'Contact phone')}
                {evField('instagram', 'Instagram / social link (URL)')}
              </div>
              <div className="space-y-4">
                <p className="text-xs font-extrabold tracking-wider uppercase text-rani">Get Involved links</p>
                {evField('volunteerUrl', 'Volunteer form link (URL)', 'Leave blank until the official SSF-approved form is ready')}
                {evField('stallUrl', 'Stall registration link (URL)')}
                {evField('donateUrl', 'Contribution / donation link (URL)')}
              </div>
            </div>
          )}
          {tab === 'Clubs' && (
            <ListEditor items={content.clubs} onChange={(v) => update('clubs', v)} title={(c) => c.name}
              make={() => ({ id: `club-${Date.now()}`, name: 'New club', logo: '', region: 'north', state: '', element: '', description: '', experience: '', stall: '', status: 'confirmed' })}
              fields={[
                { key: 'name', label: 'Club name' }, { key: 'logo', label: 'Club logo', type: 'image' },
                { key: 'region', label: 'Assigned region', type: 'select', options: regionOpts },
                { key: 'state', label: 'State(s) explored' }, { key: 'element', label: 'Cultural element' },
                { key: 'description', label: 'Activity description', type: 'textarea' }, { key: 'experience', label: 'What children can experience', type: 'textarea' },
                { key: 'stall', label: 'Stall location', help: 'Leave blank until confirmed' },
                { key: 'status', label: 'Status', type: 'select', options: [{ value: 'placeholder', label: 'Placeholder' }, { value: 'concept', label: 'Concept example' }, { value: 'confirmed', label: 'Confirmed' }] },
              ]} />
          )}
          {tab === 'States' && (
            <ListEditor items={content.states} onChange={(v) => update('states', v)} title={(s) => s.name} canAdd={false}
              fields={[
                { key: 'name', label: 'State name' }, { key: 'region', label: 'Region (moves the state to another zone)', type: 'select', options: regionOpts },
                { key: 'tagline', label: 'Tagline' }, { key: 'art', label: 'Traditional art', type: 'textarea' }, { key: 'craft', label: 'Handicrafts', type: 'textarea' },
                { key: 'folk', label: 'Folk traditions', type: 'textarea' }, { key: 'festival', label: 'Festivals', type: 'textarea' }, { key: 'architecture', label: 'Architecture', type: 'textarea' },
                { key: 'game', label: 'Traditional games', type: 'textarea' }, { key: 'geography', label: 'Geographical features', type: 'textarea' }, { key: 'fact', label: 'Unique cultural fact', type: 'textarea' },
                { key: 'eventActivities', label: 'CONFIRMED Anandmela activities for this state', type: 'lines', help: 'Only add activities the organisers have confirmed.' },
              ]} />
          )}
          {tab === 'Activities' && (
            <ListEditor items={content.activities} onChange={(v) => update('activities', v)} title={(a) => `${a.category} – ${a.name}`}
              make={() => ({ id: `act-${Date.now()}`, category: 'Arts & crafts', name: 'New activity', blurb: '', region: 'all', club: 'To be confirmed', participation: 'To be confirmed', status: 'concept' })}
              fields={[
                { key: 'category', label: 'Category', type: 'select', options: ['Traditional games', 'Arts & crafts', 'Food experiences', 'Music & dance', 'Storytelling', 'Cultural activities', 'Creative workshops', 'Talent showcases'].map((v) => ({ value: v, label: v })) },
                { key: 'name', label: 'Name' }, { key: 'blurb', label: 'Short explanation', type: 'textarea' },
                { key: 'region', label: 'Region', type: 'select', options: [{ value: 'all', label: 'All regions' }, ...regionOpts] },
                { key: 'club', label: 'Participating club' }, { key: 'participation', label: 'Participation instructions' },
                { key: 'status', label: 'Status', type: 'select', options: [{ value: 'concept', label: 'Concept' }, { value: 'confirmed', label: 'Confirmed' }] },
              ]} />
          )}
          {tab === 'Gallery' && (
            <ListEditor items={content.gallery} onChange={(v) => update('gallery', v)} title={(g) => `${g.category} – ${g.title}`}
              make={() => ({ id: `g-${Date.now()}`, category: 'Club Activities', title: 'New photograph', caption: '', src: '', scene: 'empty', shape: 'wide' })}
              fields={[
                { key: 'category', label: 'Category', type: 'select', options: GALLERY_CATEGORIES.filter((c) => c !== 'All').map((v) => ({ value: v, label: v })) },
                { key: 'title', label: 'Title' }, { key: 'caption', label: 'Caption', type: 'textarea' },
                { key: 'src', label: 'Photograph (upload or URL)', type: 'image', help: 'When a photograph is added, the concept-preview label disappears.' },
                { key: 'scene', label: 'Concept illustration (when no photograph)', type: 'select', options: ['arrival', 'north', 'south', 'east', 'west', 'stall', 'passport', 'empty'].map((v) => ({ value: v, label: v })) },
                { key: 'shape', label: 'Tile shape', type: 'select', options: ['wide', 'tall', 'square'].map((v) => ({ value: v, label: v })) },
              ]} />
          )}
          {tab === 'FAQs' && (
            <ListEditor items={content.faqs} onChange={(v) => update('faqs', v)} title={(f) => f.q} make={() => ({ q: 'New question', a: '' })}
              fields={[{ key: 'q', label: 'Question' }, { key: 'a', label: 'Answer', type: 'textarea' }]} />
          )}
          {tab === 'Raw data' && (
            <div className="space-y-3">
              <p className="font-semibold">Advanced: edit all site content as JSON, then apply.</p>
              <textarea className={`${inputCls} font-mono text-xs`} rows={24} value={raw} onChange={(ev) => setRaw(ev.target.value)} aria-label="Raw JSON content" />
              <button className="btn" onClick={() => { try { setContent({ ...DEFAULT_CONTENT, ...JSON.parse(raw) }); setMsg('Applied.'); } catch { setMsg('Invalid JSON – nothing was changed.'); } }}>Apply JSON</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
