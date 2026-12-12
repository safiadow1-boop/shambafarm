import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Stethoscope, HelpCircle, BookOpen } from 'lucide-react';

const items = [
  { to: '/app', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/app/checker', label: 'Symptom Checker', icon: Stethoscope },
  { to: '/app/faq', label: 'Farm Q&A', icon: HelpCircle },
  { to: '/app/guides', label: 'Crop Guides', icon: BookOpen },
];

export default function Sidebar() {
  return (
    <nav aria-label="Farm tools" className="md:w-56 md:shrink-0">
      <ul className="flex gap-2 overflow-x-auto pb-1 md:sticky md:top-24 md:flex-col md:overflow-visible">
        {items.map(({ to, label, icon: Icon, end }) => (
          <li key={to} className="shrink-0">
            <NavLink to={to} end={end} className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-4 py-3 font-semibold ${isActive ? 'bg-forest text-cream' : 'bg-white text-forest hover:bg-mint'}`}>
              <Icon size={20} />{label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
