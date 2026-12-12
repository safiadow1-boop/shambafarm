import { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import { getFaq } from '../lib/api.js';

const SUGGESTED = ['tomatoes', 'maize yellow', 'pests', 'water', 'compost'];

export default function Faq() {
  const [q, setQ] = useState('');
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const t = setTimeout(() => {
      setLoading(true);
      getFaq(q).then((d) => { setItems(d.items); setError(''); }).catch((e) => setError(e.message)).finally(() => setLoading(false));
    }, 250);
    return () => clearTimeout(t);
  }, [q]);

  return (
    <div className="max-w-3xl space-y-4">
      <div>
        <h1 className="text-3xl font-extrabold text-forest">Farm Q&amp;A</h1>
        <p className="mt-1">Search answers to common farming questions. For chemicals and serious crop loss, confirm with an extension officer.</p>
      </div>
      <div className="relative">
        <label htmlFor="search" className="sr-only">Search questions</label>
        <Search className="absolute left-3 top-3.5 text-forest" size={20} />
        <input id="search" className="input pl-11" placeholder="Search, e.g. compost, pests, water…" value={q} onChange={(e) => setQ(e.target.value)} />
      </div>
      <div className="flex flex-wrap gap-2">
        {SUGGESTED.map((s) => <button key={s} onClick={() => setQ(s)} className="rounded-full border-2 border-leaf px-3 py-1 text-sm font-semibold hover:bg-mint">{s}</button>)}
      </div>
      {error && <p role="alert" className="rounded-xl bg-red-50 p-3 font-semibold text-red-800">{error}</p>}
      {loading && <p>Searching…</p>}
      {!loading && !error && items.length === 0 && <p className="rounded-xl bg-yellow-50 p-3 font-semibold">No answers found. Try a different word, or ask your extension officer.</p>}
      <div className="space-y-2" aria-live="polite">
        {items.map((f) => (
          <details key={f.id} className="card group !p-0">
            <summary className="cursor-pointer list-none p-4 font-display text-lg font-bold">
              {f.q} <span className="ml-1 text-sm font-semibold text-forest">({f.category})</span>
            </summary>
            <p className="border-t border-leaf/50 p-4">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
