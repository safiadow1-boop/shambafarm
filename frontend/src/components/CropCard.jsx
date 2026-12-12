import { Link } from 'react-router-dom';
export default function CropCard({ crop }) {
  return (
    <Link to={`/app/guides/${crop.id}`} className="card block overflow-hidden !p-0 hover:border-forest">
      <div className="grid h-32 place-items-center text-6xl" style={{ backgroundColor: crop.color + '33' }} aria-hidden="true">{crop.emoji}</div>
      <div className="p-4">
        <h3 className="text-xl font-bold">{crop.name}</h3>
        <p className="text-sm font-semibold text-forest">{crop.swahili}</p>
        <p className="mt-1 text-sm text-ink/80">{crop.summary}</p>
      </div>
    </Link>
  );
}
