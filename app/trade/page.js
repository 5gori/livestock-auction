'use client';
import { useState } from 'react';
import Link from 'next/link';

const t = {
  en: { title: 'Buy & Sell Livestock', phone: 'M-Pesa Phone', amount: 'Amount (KES)', pay: 'Send STK Push (Demo)', success: 'Payment request sent (demo). In production this triggers a real M-Pesa prompt.' },
  sw: { title: 'Nunua na Uza Mifugo', phone: 'Nambari ya M-Pesa', amount: 'Kiasi (KES)', pay: 'Tuma STK Push (Demo)', success: 'Ombi la malipo limetumwa (demo). Katika toleo halisi litaanzisha M-Pesa.' },
  so: { title: 'Iibso & Iibi Xoolaha', phone: 'Lambarka M-Pesa', amount: 'Qadarka (KES)', pay: 'Dir STK (Demo)', success: 'Codsiga lacag-bixinta waa la diray (demo).' },
};

export default function Trade() {
  const [lang, setLang] = useState('en');
  const [phone, setPhone] = useState('');
  const [amount, setAmount] = useState(15000);
  const [done, setDone] = useState(false);
  const L = t[lang];

  const pay = (e) => { e.preventDefault(); if (phone.length >= 9) setDone(true); };

  return (
    <div className="min-h-screen px-6 py-12">
      <div className="max-w-lg mx-auto">
        <div className="flex justify-between items-center mb-6">
          <Link href="/" className="text-herd-gold text-sm">← Markets</Link>
          <div className="flex gap-2 text-xs">
            {['en','sw','so'].map(l => (
              <button key={l} onClick={() => setLang(l)} className={`px-2 py-1 rounded ${lang===l?'bg-herd-gold text-black':'bg-white/10'}`}>{l.toUpperCase()}</button>
            ))}
          </div>
        </div>
        <div className="panel rounded-2xl p-8">
          <h1 className="text-3xl font-bold mb-2">{L.title}</h1>
          <p className="text-sm text-gray-400 mb-6">Galla Goat • Baringo • Demo transaction</p>
          {!done ? (
            <form onSubmit={pay} className="space-y-4">
              <div><label className="text-sm text-gray-400">{L.phone}</label><input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="07XX XXX XXX" className="w-full bg-black/40 border border-white/10 rounded px-4 py-3 mt-1" /></div>
              <div><label className="text-sm text-gray-400">{L.amount}</label><input type="number" value={amount} onChange={e=>setAmount(Number(e.target.value))} className="w-full bg-black/40 border border-white/10 rounded px-4 py-3 mt-1" /></div>
              <button type="submit" className="w-full bg-green-600 text-white py-3 rounded font-semibold">{L.pay}</button>
            </form>
          ) : (
            <div className="text-center py-6">
              <div className="text-4xl mb-3">✓</div>
              <p className="text-herd-gold">{L.success}</p>
              <p className="text-xs text-gray-500 mt-4">Prototype only. Real M-Pesa requires Safaricom Daraja API credentials and merchant approval.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
