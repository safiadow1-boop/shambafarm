import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { useAuth } from '../lib/AuthContext.jsx';

export default function Auth({ mode }) {
  const isRegister = mode === 'register';
  const { user, login, register } = useAuth();
  const nav = useNavigate();
  const [f, setF] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  if (user) return <Navigate to="/app" replace />;

  async function submit(e) {
    e.preventDefault(); setError('');
    if (isRegister && !f.name.trim()) return setError('Please enter your name.');
    if (!/^\S+@\S+\.\S+$/.test(f.email)) return setError('Please enter a valid email address.');
 if (isRegister && f.password.length < 8) return setError('Password must be at least 8 characters.');
 setBusy(true);
    try { await (isRegister ? register(f) : login(f)); nav('/app'); }
    catch (err) { setError(err.message); }
    finally { setBusy(false); }
  }

  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <h1 className="text-4xl font-extrabold text-forest">{isRegister ? 'Create your account' : 'Log in'}</h1>
      <p className="mt-2">{isRegister ? 'Save your crop checks to your account and see them on any device.' : 'Welcome back. Log in to see your saved crop checks.'}</p>
      <form onSubmit={submit} noValidate className="mt-6 space-y-4">
        {isRegister && <div><label htmlFor="name" className="font-semibold">Your name</label><input id="name" className="input mt-1" autoComplete="name" value={f.name} onChange={set('name')} /></div>}
        <div><label htmlFor="email" className="font-semibold">Email</label><input id="email" type="email" className="input mt-1" autoComplete="email" value={f.email} onChange={set('email')} /></div>
        <div><label htmlFor="password" className="font-semibold">Password{isRegister && ' (at least 8 characters)'}</label>
          <input id="password" type="password" className="input mt-1" autoComplete={isRegister ? 'new-password' : 'current-password'} value={f.password} onChange={set('password')} /></div>
        {error && <p role="alert" className="font-semibold text-red-700">{error}</p>}
        <button className="btn-primary w-full" disabled={busy}>{busy ? <><Loader2 className="animate-spin" size={18} /> Please wait…</> : isRegister ? 'Create account' : 'Log in'}</button>
      </form>
      <p className="mt-4">{isRegister ? <>Already have an account? <Link className="font-bold text-forest underline" to="/login">Log in</Link></> : <>New here? <Link className="font-bold text-forest underline" to="/register">Create an account</Link></>}</p>
      <p className="mt-2 text-sm text-ink/70">You can also <Link className="underline" to="/app">use the tools without an account</Link>.</p>
    </div>
  );
}
