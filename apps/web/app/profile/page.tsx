'use client';
import { useEffect, useState } from 'react';
export default function ProfilePage() {
  const [user, setUser] = useState<any>(null);
  const [business, setBusiness] = useState('');
  const [payment, setPayment] = useState('');
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) { window.location.href = '/auth/login'; return; }
    fetch('/api/me', { headers: { Authorization: `Bearer ${token}` }}).then(r=>r.json()).then(setUser);
  }, []);
  const save = async () => {
    const token = localStorage.getItem('token')!;
    const res = await fetch('/api/me', { method: 'PUT', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify({ business, payment }) });
    if (res.ok) alert('Salvato');
  };
  useEffect(()=>{ if (user){ setBusiness(user.business||''); setPayment(user.payment||''); }}, [user]);
  if (!user) return <div className="card">Caricamento...</div>;
  return (
    <div className="card max-w-lg space-y-3">
      <h2 className="text-xl font-semibold">Profilo</h2>
      <p><strong>Email:</strong> {user.email}</p>
      <label className="label">Nome attività</label>
      <input className="input" value={business} onChange={e=>setBusiness(e.target.value)} />
      <label className="label">Metodo di pagamento (token/mock)</label>
      <input className="input" value={payment} onChange={e=>setPayment(e.target.value)} />
      <button className="btn btn-primary" onClick={save}>Salva</button>
    </div>
  );
}
