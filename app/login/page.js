'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function Login() {
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const submit = (e) => { e.preventDefault(); setMsg(email ? 'Signed in (demo). Explore markets.' : 'Enter email'); };
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="panel rounded-2xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold mb-6">Sign In</h1>
        <form onSubmit={submit} className="space-y-4">
          <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} className="w-full bg-black/40 border border-white/10 rounded px-4 py-3" />
          <input type="password" placeholder="Password" className="w-full bg-black/40 border border-white/10 rounded px-4 py-3" />
          <button type="submit" className="w-full bg-herd-gold text-black py-3 rounded font-semibold">Sign In</button>
        </form>
        {msg && <p className="mt-4 text-sm text-herd-gold">{msg}</p>}
        <p className="mt-6 text-sm text-gray-400">No account? <Link href="/signup" className="text-herd-gold">Create one</Link></p>
        <Link href="/" className="block mt-4 text-sm text-gray-500">← Back</Link>
      </div>
    </div>
  );
}
