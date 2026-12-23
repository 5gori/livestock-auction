'use client';
import { useState } from 'react';
import { MapPin, Video, DollarSign } from 'lucide-react';

const markets = [
  { region: 'Kenya', markets: ['Garissa', 'Kimalel (Baringo)', 'Maralal', 'Nairobi ASK'], goat: 'KES 5,000 – 15,000', cattle: 'KES 40,000 – 200,000+', note: 'Kimalel 2026 benchmark ~KES 15,000/goat' },
  { region: 'Ethiopia', markets: ['Addis Ababa', 'Dire Dawa', 'Borana'], goat: 'ETB 3,000 – 12,000', cattle: 'ETB 25,000 – 150,000', note: 'Major live export corridor' },
  { region: 'Tanzania', markets: ['Arusha', 'Dar es Salaam', 'Dodoma'], goat: 'TZS 80,000 – 250,000', cattle: 'TZS 400,000 – 2,000,000', note: 'Cross-border trade with Kenya' },
  { region: 'Uganda', markets: ['Kampala', 'Mbarara'], goat: 'UGX 150,000 – 500,000', cattle: 'UGX 800,000 – 4,000,000', note: 'Dairy and beef mixed' },
  { region: 'Somalia / Somaliland', markets: ['Hargeisa', 'Bosaso'], goat: 'USD 40 – 120', cattle: 'USD 200 – 800', note: 'Export-oriented' },
  { region: 'Namibia', markets: ['Grootfontein', 'Windhoek'], goat: 'N$ 800 – 2,500', cattle: 'N$ 8,000 – 30,000+', note: 'Formal auction system' },
  { region: 'South Africa', markets: ['Johannesburg', 'Bloemfontein'], goat: 'ZAR 1,200 – 4,000', cattle: 'ZAR 8,000 – 40,000+', note: 'Commercial feedlot influence' },
  { region: 'Global Reference', markets: ['Australia', 'USA', 'Brazil'], goat: 'USD 80 – 300', cattle: 'USD 800 – 3,500+', note: 'Breed and weight dependent' },
];

const listings = [
  { id: 1, type: 'Goat', breed: 'Galla', location: 'Baringo, Kenya', price: 'KES 12,000 – 16,000', status: 'Live' },
  { id: 2, type: 'Cattle', breed: 'Boran', location: 'Garissa, Kenya', price: 'KES 90,000 – 140,000', status: 'Upcoming' },
  { id: 3, type: 'Goat', breed: 'Small East African', location: 'Maralal, Kenya', price: 'KES 6,000 – 10,000', status: 'Live' },
  { id: 4, type: 'Cattle', breed: 'Sahiwal', location: 'Namibia', price: 'N$ 15,000 – 22,000', status: 'Upcoming' },
];

export default function Home() {
  const [region, setRegion] = useState('All');
  const filtered = region === 'All' ? markets : markets.filter(m => m.region.includes(region));

  return (
    <div className="min-h-screen">
      <nav className="border-b border-white/10 py-4 px-6 flex items-center justify-between">
        <div className="text-2xl font-bold text-herd-gold">HERD LIVE</div>
        <div className="flex gap-4 text-sm">
          <a href="/auction" className="hover:text-herd-gold">Live Auction</a>
          <a href="/login" className="hover:text-herd-gold">Sign In</a>
          <a href="/signup" className="bg-herd-gold text-black px-4 py-1.5 rounded font-semibold">Join</a>
        </div>
      </nav>

      <section className="py-16 px-6 text-center">
        <h1 className="text-5xl font-bold mb-4">Livestock auctions.<br />Every market. One platform.</h1>
        <p className="text-gray-400 max-w-2xl mx-auto mb-8">East Africa, Africa, and global reference prices. Live and upcoming lots with regional ranges.</p>
        <div className="flex justify-center gap-3 mb-6 flex-wrap">
          {['All', 'Kenya', 'Ethiopia', 'Tanzania', 'Namibia'].map(r => (
            <button key={r} onClick={() => setRegion(r)} className={`px-4 py-2 rounded-full text-sm ${region === r ? 'bg-herd-gold text-black' : 'bg-white/10'}`}>{r}</button>
          ))}
        </div>
      </section>

      <section className="px-6 pb-12 max-w-6xl mx-auto">
        <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2"><MapPin className="text-herd-gold" /> Regional Price Ranges</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {filtered.map(m => (
            <div key={m.region} className="panel rounded-2xl p-5">
              <h3 className="text-xl font-semibold text-herd-gold mb-2">{m.region}</h3>
              <p className="text-sm text-gray-400 mb-2">Markets: {m.markets.join(', ')}</p>
              <div className="text-sm"><span className="text-white">Goat:</span> {m.goat}</div>
              <div className="text-sm"><span className="text-white">Cattle:</span> {m.cattle}</div>
              <p className="text-xs text-gray-500 mt-2">{m.note}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 pb-16 max-w-6xl mx-auto">
        <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2"><Video className="text-herd-gold" /> Example Lots</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {listings.map(l => (
            <div key={l.id} className="panel rounded-2xl p-4">
              <div className="text-xs text-herd-gold mb-1">{l.status}</div>
              <div className="font-semibold">{l.breed} {l.type}</div>
              <div className="text-sm text-gray-400">{l.location}</div>
              <div className="text-sm mt-2 flex items-center gap-1"><DollarSign className="w-3 h-3" /> {l.price}</div>
              <a href="/auction" className="mt-3 block text-center bg-herd-gold/20 text-herd-gold text-sm py-2 rounded hover:bg-herd-gold/30">View Auction</a>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-white/10 py-8 text-center text-sm text-gray-500">HERD LIVE • Multi-region livestock marketplace</footer>
    </div>
  );
}
