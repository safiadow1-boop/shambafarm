import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Stethoscope, HelpCircle, BookOpen, Lightbulb, Trash2 } from 'lucide-react';
import DashboardCard from '../components/DashboardCard.jsx';
import CropCard from '../components/CropCard.jsx';
import ActivityChart from '../components/ActivityChart.jsx';
import useCrops from '../lib/useCrops.js';
import { getHistory, clearHistory } from '../lib/history.js';
import { getChecks, clearChecks } from '../lib/api.js';
import { useAuth } from '../lib/AuthContext.jsx';

const TIPS = [
  'Mulch around your crops to keep soil moist and cut weeds.',
  'Rotate crops each season. Following beans with maize helps soil and breaks pest cycles.',
  'Check the underside of leaves often. Many pests hide there.',
  'Water early in the morning to reduce disease and evaporation.',
  'Use certified seed from a trusted dealer for better germination and disease resistance.',
  'Remove and destroy badly diseased plants; do not compost them.',
  'Add compost or well-rotted manure before planting to build soil health.',
];

export default function Dashboard() {
  const { crops } = useCrops();
  const { user } = useAuth();
  const [history, setHistory] = useState([]);
  useEffect(() => {
    if (user) getChecks().then((d) => setHistory(d.checks)).catch(() => setHistory([]));
    else setHistory(getHistory());
  }, [user]);
  const tip = TIPS[Math.floor(Date.now() / 86400000) % TIPS.length];
  const hour = new Date().getHours();
  const greet = hour < 12 ? 'Habari ya asubuhi' : hour < 17 ? 'Habari ya mchana' : 'Habari ya jioni';

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-forest md:text-4xl">{greet}, {user ? user.name.split(' ')[0] : 'farmer'} 👋</h1>
        <p className="mt-1 text-lg">What would you like to do on your farm today?</p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <DashboardCard to="/app/checker" icon={Stethoscope} title="Check a crop" text="Pick the symptoms you see to find likely diseases or pests." tone="bg-sun/40" />
        <DashboardCard to="/app/faq" icon={HelpCircle} title="Farm Q&A" text="Search answers to common farming questions." />
        <DashboardCard to="/app/guides" icon={BookOpen} title="Crop guides" text="Learn how to grow five common Kenyan crops." />
      </div>
      <div className="flex gap-3 rounded-2xl bg-sun/30 p-4">
        <Lightbulb className="shrink-0 text-forest" />
        <p><strong>Tip of the day:</strong> {tip}</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="card">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Recent symptom checks</h2>
            {history.length > 0 && <button className="flex items-center gap-1 text-sm font-semibold text-forest" onClick={async () => { if (user) await clearChecks().catch(() => {}); else clearHistory(); setHistory([]); }}><Trash2 size={14} /> Clear</button>}
          </div>
          {history.length === 0 ? (
            <p className="mt-3">No checks yet. <Link className="font-bold text-forest underline" to="/app/checker">Check your first crop.</Link></p>
          ) : (
            <ul className="mt-3 divide-y divide-leaf/50">
              {history.slice(0, 5).map((h, i) => (
                <li key={i} className="py-2"><p className="font-semibold">{h.problem || 'No clear problem identified'}</p>
                  <p className="text-sm text-ink/70">{new Date(h.date).toLocaleDateString('en-KE')} · {h.crop}</p></li>
              ))}
            </ul>
          )}
          <p className="mt-3 text-xs text-ink/60">{user ? 'Saved to your account.' : <>Saved only on this device. <Link className="underline" to="/register">Create an account</Link> to keep it.</>}</p>
        </section>
        <section className="card"><h2 className="mb-2 text-xl font-bold">Checks this week</h2><ActivityChart history={history} /></section>
      </div>
      <section>
        <h2 className="mb-3 text-xl font-bold">Crop guides</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{crops.slice(0, 3).map((c) => <CropCard key={c.id} crop={c} />)}</div>
      </section>
    </div>
  );
}
