'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function Auction() {
  const [bid, setBid] = useState(15000);
  const [current, setCurrent] = useState(14500);
  const place = () => { if (bid > current) setCurrent(bid); };
  return (
    <div className="min-h-screen px-6 py-12">
      <Link href="/" className="text-sm text-herd-gold">← Markets</Link>
      <div className="max-w-3xl mx-auto mt-8 panel rounded-2xl p-8">
        <div className="text-xs text-herd-gold mb-2">LIVE • Demo</div>
        <h1 className="text-4xl font-bold mb-2">Galla Goat Lot #42</h1>
        <p className="text-gray-400 mb-6">Baringo, Kenya • Estimated 28–32 kg</p>
        <div className="text-3xl font-bold text-herd-gold mb-6">Current: KES {current.toLocaleString()}</div>
        <div className="flex gap-3">
          <input type="number" value={bid} onChange={e => setBid(Number(e.target.value))} className="bg-black/40 border border-white/10 rounded px-4 py-3 w-40" />
          <button onClick={place} className="bg-herd-gold text-black px-6 py-3 rounded font-semibold">Place Bid</button>
        </div>
        <p className="text-xs text-gray-500 mt-4">Demo auction. Bids update instantly.</p>
      </div>
    </div>
  );
}
