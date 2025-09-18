'use client';
import { useEffect, useState } from 'react';
import clsx from 'clsx';
type MenuItem = { name: string; price?: string; desc?: string };
type MenuSection = { title: string; items: MenuItem[] };
type AppConfig = { name: string; homepageText: string; aboutText: string; template: string; menu: MenuSection[] };

const DEFAULT_CONFIG: AppConfig = {
  name: 'Il Mio Ristorante',
  homepageText: 'Benvenuti nel nostro ristorante!',
  aboutText: 'Siamo una famiglia con passione per la cucina.',
  template: 'classic-red',
  menu: [
    { title: 'Antipasti', items: [{ name: 'Bruschetta', price: '6.50' }] },
    { title: 'Primi', items: [{ name: 'Carbonara', price: '12.00' }] }
  ]
};
const TEMPLATES = [
  { id: 'classic-red', label: 'Classic Red' },
  { id: 'modern-dark', label: 'Modern Dark' },
  { id: 'green-fresh', label: 'Green Fresh' },
  { id: 'minimal-white', label: 'Minimal White' },
  { id: 'gold-elegant', label: 'Gold Elegant' }
];

export default function BuilderPage() {
  const [config, setConfig] = useState<AppConfig>(DEFAULT_CONFIG);
  useEffect(()=>{ if (!localStorage.getItem('token')) window.location.href='/auth/login'; }, []);

  const addSection = () => setConfig(c => ({ ...c, menu: [...c.menu, { title: 'Nuova sezione', items: [] }] }));
  const addItem = (si: number) => setConfig(c => { const copy = structuredClone(c); copy.menu[si].items.push({ name: 'Nuovo piatto', price: '0.00' }); return copy; });

  const saveApp = async () => {
    const token = localStorage.getItem('token')!;
    const res = await fetch('/api/apps', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify({ name: config.name, template: config.template, configJson: JSON.stringify(config) }) });
    if (!res.ok) { alert('Errore salvataggio'); return; }
    alert('App salvata');
  };
  const generate = async () => {
    const token = localStorage.getItem('token')!;
    const res = await fetch('/api/generate', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify({ config }) });
    if (!res.ok) { alert('Errore generazione'); return; }
    const j = await res.json();
    alert('Generata! Esegui `npm run generate:app` e scarica lo ZIP in packages/generator/dist/' + j.slug + '-mobile-app.zip');
  };

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="card space-y-3">
        <h2 className="text-xl font-semibold">Configura la tua App</h2>
        <label className="label">Nome ristorante</label>
        <input className="input" value={config.name} onChange={e=>setConfig({...config, name: e.target.value})} />
        <label className="label">Testo Home</label>
        <textarea className="input" rows={3} value={config.homepageText} onChange={e=>setConfig({...config, homepageText: e.target.value})} />
        <label className="label">Chi siamo</label>
        <textarea className="input" rows={3} value={config.aboutText} onChange={e=>setConfig({...config, aboutText: e.target.value})} />
        <label className="label">Template</label>
        <div className="grid grid-cols-2 gap-2">
          {TEMPLATES.map(t => (
            <button key={t.id} className={clsx('btn', config.template===t.id && 'btn-primary')} onClick={()=>setConfig({...config, template: t.id})}>{t.label}</button>
          ))}
        </div>
        <div className="mt-4">
          <h3 className="font-semibold mb-2">Menù</h3>
          {config.menu.map((sec, si)=>(
            <div key={si} className="border rounded-xl p-3 mb-2">
              <input className="input mb-2" value={sec.title} onChange={e=>{ const copy = structuredClone(config); copy.menu[si].title = e.target.value; setConfig(copy); }} />
              {sec.items.map((it, ii)=>(
                <div key={ii} className="grid grid-cols-2 gap-2 mb-2">
                  <input className="input" value={it.name} onChange={e=>{ const copy = structuredClone(config); copy.menu[si].items[ii].name = e.target.value; setConfig(copy); }} />
                  <input className="input" value={it.price||''} onChange={e=>{ const copy = structuredClone(config); copy.menu[si].items[ii].price = e.target.value; setConfig(copy); }} placeholder="Prezzo" />
                </div>
              ))}
              <button className="btn" onClick={()=>addItem(si)}>+ Voce</button>
            </div>
          ))}
          <button className="btn" onClick={addSection}>+ Sezione</button>
        </div>
        <div className="flex gap-2">
          <button className="btn" onClick={saveApp}>Salva</button>
          <button className="btn btn-primary" onClick={generate}>Genera App</button>
        </div>
      </div>
      <div className="card">
        <h2 className="text-xl font-semibold mb-2">Anteprima</h2>
        <div className={clsx("rounded-2xl p-4", {
          "bg-red-50 border border-red-200": config.template==='classic-red',
          "bg-zinc-900 text-white": config.template==='modern-dark',
          "bg-green-50 border border-green-200": config.template==='green-fresh',
          "bg-white border": config.template==='minimal-white',
          "bg-yellow-50 border border-yellow-200": config.template==='gold-elegant'
        })}>
          <h3 className="text-2xl font-bold">{config.name}</h3>
          <p className="mt-2">{config.homepageText}</p>
          <h4 className="mt-4 font-semibold">Menù</h4>
          {config.menu.map((sec, i)=>(
            <div key={i} className="mt-2">
              <div className="font-semibold">{sec.title}</div>
              <ul className="pl-4 list-disc">{sec.items.map((it, j)=> <li key={j}>{it.name} {it.price?`- ${it.price}`:''}</li>)}</ul>
            </div>
          ))}
          <div className="mt-4 text-sm opacity-70">Template: {config.template}</div>
        </div>
      </div>
    </div>
  );
}
