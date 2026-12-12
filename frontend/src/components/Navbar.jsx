import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Sprout, Menu, X } from 'lucide-react';
import { useAuth } from '../lib/AuthContext.jsx';

export default function Navbar({ app = false }) {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const links = [{ to: '/', label: 'Home' }, { to: '/about', label: 'About' }, { to: '/contact', label: 'Contact' }];
  const cls = ({ isActive }) => `rounded-lg px-3 py-2 font-semibold hover:bg-mint ${isActive ? 'text-forest underline underline-offset-8 decoration-sun decoration-2' : ''}`;
  const cta = app ? 'My Dashboard' : 'Get Started';
  return (
    <header className="sticky top-0 z-40 border-b border-leaf/60 bg-cream/95 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3" aria-label="Main">
        <Link to="/" className="flex items-center gap-2 font-display text-2xl font-extrabold text-forest">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-forest text-sun"><Sprout size={20} /></span>ShambaFarm
        </Link>
        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => <NavLink key={l.to} to={l.to} end className={cls}>{l.label}</NavLink>)}
          {user
            ? <button onClick={logout} className="rounded-lg px-3 py-2 font-semibold hover:bg-mint">Log out ({user.name.split(' ')[0]})</button>
            : <NavLink to="/login" className={cls}>Log in</NavLink>}
          <Link to="/app" className={`${app ? 'btn-ghost' : 'btn-primary'} ml-2 py-2`}>{cta}</Link>
        </div>
        <button className="rounded-lg p-2 md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
      </nav>
      {open && (
        <div className="flex flex-col gap-1 border-t border-leaf/60 px-4 py-3 md:hidden" onClick={() => setOpen(false)}>
          {links.map((l) => <NavLink key={l.to} to={l.to} end className={cls}>{l.label}</NavLink>)}
          {user ? <button onClick={logout} className="rounded-lg px-3 py-2 text-left font-semibold hover:bg-mint">Log out ({user.name.split(' ')[0]})</button>
            : <NavLink to="/login" className={cls}>Log in</NavLink>}
          <Link to="/app" className="btn-primary mt-2">{cta}</Link>
        </div>
      )}
    </header>
  );
}
