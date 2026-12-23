'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function Signup() {
  const [done, setDone] = useState(false);
  const submit = (e) => { e.preventDefault(); setDone(true); };
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="panel rounded-2xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold mb-6">Create Account</h1>
        {!done ? (
          <form onSubmit={submit} className="space-y-4">
            <input placeholder="Full Name" className="w-full bg-black/40 border border-white/10 rounded px-4 py-3" />
            <input type="email" placeholder="Email" className="w-full bg-black/40 border border-white/10 rounded px-4 py-3" />
            <input type="password" placeholder="Password" className="w-full bg-black/40 border border-white/10 rounded px-4 py-3" />
            <select className="w-full bg-black/40 border border-white/10 rounded px-4 py-3 text-gray-300"><option>I am a</option><option>Buyer</option><option>Seller / Farmer</option><option>Trader</option></select>
            <button type="submit" className="w-full bg-herd-gold text-black py-3 rounded font-semibold">Create Account</button>
          </form>
        ) : <p className="text-herd-gold">Account created (demo). You can now explore markets.</p>}
        <Link href="/login" className="block mt-6 text-sm text-herd-gold">Already have an account? Sign in</Link>
        <Link href="/" className="block mt-2 text-sm text-gray-500">← Back</Link>
      </div>
    </div>
  );
}
