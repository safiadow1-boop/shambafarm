import { Link } from 'react-router-dom';
export default function DashboardCard({ to, icon: Icon, title, text, tone = 'bg-mint' }) {
  return (
    <Link to={to} className="card group block hover:border-forest">
      <span className={`mb-3 grid h-12 w-12 place-items-center rounded-xl ${tone} text-forest`}><Icon size={24} /></span>
      <h3 className="text-xl font-bold">{title}</h3>
      <p className="mt-1 text-ink/80">{text}</p>
    </Link>
  );
}
