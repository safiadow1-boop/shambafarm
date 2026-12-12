import { Bug, Leaf, Droplets } from 'lucide-react';

const icons = { Pest: Bug, Disease: Leaf, 'Nutrient problem': Droplets };

function List({ title, items }) {
  if (!items?.length) return null;
  return (
    <div>
      <h4 className="mb-1 font-display text-lg font-bold">{title}</h4>
      <ul className="list-disc space-y-1 pl-5">{items.map((t, i) => <li key={i}>{t}</li>)}</ul>
    </div>
  );
}

export default function ResultCard({ item, best }) {
  const Icon = icons[item.type] || Leaf;
  return (
    <section className={`card space-y-3 ${best ? 'border-2 border-forest' : ''}`}>
      <div className="flex items-start gap-3">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-mint text-forest"><Icon size={22} /></span>
        <div>
          <p className="text-sm font-semibold text-forest">{best ? 'Closest match' : 'Also possible'} · {item.type}</p>
          <h3 className="text-2xl font-bold">{item.name}</h3>
          <p className="text-sm text-ink/70">Matches {item.matched} of {item.total} known symptoms</p>
        </div>
      </div>
      <List title="Symptoms to look for" items={item.symptoms} />
      <List title="Possible causes" items={item.causes} />
      <List title="Preventive measures" items={item.prevention} />
      <List title="Suggested next steps" items={item.nextSteps} />
    </section>
  );
}
