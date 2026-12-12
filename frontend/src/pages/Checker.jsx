import { useEffect, useMemo, useState } from 'react';
import { Loader2, Stethoscope, Info } from 'lucide-react';
import ResultCard from '../components/ResultCard.jsx';
import useCrops from '../lib/useCrops.js';
import { getDiseases, diagnose } from '../lib/api.js';
import { addHistory } from '../lib/history.js';
import { useAuth } from '../lib/AuthContext.jsx';

export default function Checker() {
  const { crops } = useCrops();
  const { user } = useAuth();
  const [crop, setCrop] = useState('');
  const [diseases, setDiseases] = useState([]);
  const [picked, setPicked] = useState([]);
  const [matches, setMatches] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setPicked([]); setMatches(null); setError(''); setDiseases([]);
    if (!crop) return;
    getDiseases(crop).then((d) => setDiseases(d.diseases)).catch((e) => setError(e.message));
  }, [crop]);

  const symptoms = useMemo(() => [...new Set(diseases.flatMap((d) => d.symptoms))], [diseases]);
  const toggle = (s) => setPicked((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s]));

  async function run() {
    setLoading(true); setError('');
    try {
      const d = await diagnose(crop, picked);
      setMatches(d.matches);
      if (!user) addHistory({ date: new Date().toISOString(), crop: crops.find((c) => c.id === crop)?.name || crop, problem: d.matches[0]?.name || 'No match found' });
    } catch (e) { setError(e.message); }
    finally { setLoading(false); }
  }

  return (
    <div className="max-w-3xl space-y-5">
      <div>
        <h1 className="text-3xl font-extrabold text-forest">Symptom Checker</h1>
        <p className="mt-1">Choose your crop, tick what you can see on the plants, and we will list the most likely diseases or pests.</p>
      </div>
      <div>
        <label htmlFor="crop" className="font-semibold">1. Which crop?</label>
        <select id="crop" className="input mt-1" value={crop} onChange={(e) => setCrop(e.target.value)}>
          <option value="">Select a crop…</option>
          {crops.map((c) => <option key={c.id} value={c.id}>{c.emoji} {c.name}</option>)}
        </select>
      </div>
      {symptoms.length > 0 && (
        <fieldset>
          <legend className="font-semibold">2. What do you see? (tick all that apply)</legend>
          <div className="mt-2 grid gap-2">
            {symptoms.map((s) => (
              <label key={s} className={`flex cursor-pointer items-start gap-3 rounded-xl border-2 p-3 ${picked.includes(s) ? 'border-forest bg-mint' : 'border-leaf bg-white'}`}>
                <input type="checkbox" className="mt-1 h-5 w-5 accent-forest" checked={picked.includes(s)} onChange={() => toggle(s)} />
                <span>{s}</span>
              </label>
            ))}
          </div>
        </fieldset>
      )}
      {crop && (
        <button className="btn-primary w-full sm:w-auto" onClick={run} disabled={!picked.length || loading}>
          {loading ? <><Loader2 className="animate-spin" size={20} /> Checking…</> : <><Stethoscope size={20} /> Check symptoms</>}
        </button>
      )}
      {error && <p role="alert" className="rounded-xl bg-red-50 p-3 font-semibold text-red-800">{error}</p>}
      {matches && (
        <div className="space-y-4" aria-live="polite">
          {matches.length === 0
            ? <p className="rounded-xl bg-yellow-50 p-4 font-semibold">No match found. Please show the plant to your county agricultural extension officer.</p>
            : matches.map((m, i) => <ResultCard key={m.id} item={m} best={i === 0} />)}
          <p className="flex gap-2 rounded-xl bg-mint p-3 text-sm"><Info size={18} className="shrink-0" />
            These are possible matches from a built-in guide, not a confirmed diagnosis, and no chemical doses are given. Confirm with an extension officer or licensed agrovet.</p>
        </div>
      )}
    </div>
  );
}
