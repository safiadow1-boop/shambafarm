import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Sun, Layers, Sprout, Droplets, Bug, Wheat } from 'lucide-react';
import CropCard from '../components/CropCard.jsx';
import useCrops from '../lib/useCrops.js';

export default function Guides() {
  const { id } = useParams();
  const { crops, loading, error } = useCrops();
  if (loading) return <p>Loading crop guides…</p>;
  if (error) return <p role="alert" className="rounded-xl bg-red-50 p-3 font-semibold text-red-800">{error}</p>;

  if (!id) {
    return (
      <div className="space-y-4">
        <h1 className="text-3xl font-extrabold text-forest">Crop Guides</h1>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{crops.map((c) => <CropCard key={c.id} crop={c} />)}</div>
      </div>
    );
  }
  const c = crops.find((x) => x.id === id);
  if (!c) return <p>Guide not found. <Link className="font-bold underline" to="/app/guides">Back to guides</Link></p>;
  const rows = [
    [Sun, 'Growing conditions', c.conditions], [Layers, 'Soil requirements', c.soil], [Sprout, 'Planting', c.planting],
    [Droplets, 'Watering', c.watering], [Wheat, 'Harvesting', c.harvest],
  ];
  return (
    <article className="max-w-3xl space-y-4">
      <Link to="/app/guides" className="inline-flex items-center gap-1 font-semibold text-forest"><ArrowLeft size={18} /> All guides</Link>
      <header className="flex items-center gap-4 rounded-2xl p-5" style={{ backgroundColor: c.color + '33' }}>
        <span className="text-6xl" aria-hidden="true">{c.emoji}</span>
        <div><h1 className="text-3xl font-extrabold text-forest">{c.name}</h1><p className="font-semibold">{c.swahili}</p></div>
      </header>
      {rows.map(([Icon, title, text]) => (
        <section key={title} className="card"><h2 className="flex items-center gap-2 text-xl font-bold"><Icon size={20} className="text-forest" />{title}</h2><p className="mt-1">{text}</p></section>
      ))}
      <section className="card"><h2 className="flex items-center gap-2 text-xl font-bold"><Bug size={20} className="text-forest" />Common pests and diseases</h2>
        <ul className="mt-1 list-disc space-y-1 pl-5">{c.pests.map((p) => <li key={p}>{p}</li>)}</ul></section>
      <p className="text-sm text-ink/70">General guidance only. Timing and varieties differ by county, so check with your local extension officer.</p>
    </article>
  );
}
