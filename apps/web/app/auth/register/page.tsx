'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
export default function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const res = await fetch('/api/auth/register', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) });
    if (!res.ok) { const j = await res.json(); setError(j.error || 'Errore'); return; }
    router.push('/auth/login');
  };
  return (
    <div className="card max-w-md">
      <h2 className="text-xl font-semibold mb-4">Registrati</h2>
      <form onSubmit={submit} className="space-y-3">
        <label className="label">Email</label>
        <input className="input" value={email} onChange={e=>setEmail(e.target.value)} />
        <label className="label">Password</label>
        <input className="input" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        {error && <p className="text-red-600 text-sm">{error}</p>}
        <button className="btn btn-primary" type="submit">Crea account</button>
      </form>
    </div>
  );
}
