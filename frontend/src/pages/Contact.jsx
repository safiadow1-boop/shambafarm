import { useState } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { sendContact } from '../lib/api.js';

export default function Contact() {
  const [f, setF] = useState({ name: '', email: '', message: '' });
  const [errs, setErrs] = useState({});
  const [status, setStatus] = useState('idle');
  const [serverError, setServerError] = useState('');
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    const v = {};
    if (!f.name.trim()) v.name = 'Please enter your name.';
    if (!/^\S+@\S+\.\S+$/.test(f.email)) v.email = 'Please enter a valid email address.';
    if (f.message.trim().length < 10) v.message = 'Please write at least 10 characters.';
    setErrs(v); setServerError('');
    if (Object.keys(v).length) return;
    setStatus('sending');
    try { await sendContact(f); setStatus('sent'); setF({ name: '', email: '', message: '' }); }
    catch (err) { setServerError(err.message); setStatus('idle'); }
  }

  const field = (id, label, el) => (
    <div><label htmlFor={id} className="font-semibold">{label}</label>{el}
      {errs[id] && <p id={`${id}-err`} role="alert" className="mt-1 font-semibold text-red-700">{errs[id]}</p>}</div>
  );
  return (
    <div className="mx-auto max-w-xl px-4 py-12">
      <h1 className="text-4xl font-extrabold text-forest">Contact us</h1>
      <p className="mt-2">Questions, feedback or partnership ideas? We would love to hear from you.</p>
      {status === 'sent' && (
        <p role="status" className="mt-6 flex items-center gap-2 rounded-xl bg-mint p-4 font-semibold"><CheckCircle2 className="text-forest" /> Thank you. Your message was received.</p>
      )}
      <form onSubmit={submit} noValidate className="mt-6 space-y-4">
        {field('name', 'Your name', <input id="name" className="input mt-1" value={f.name} onChange={set('name')} aria-describedby="name-err" />)}
        {field('email', 'Email', <input id="email" type="email" className="input mt-1" value={f.email} onChange={set('email')} aria-describedby="email-err" />)}
        {field('message', 'Message', <textarea id="message" rows={5} className="input mt-1" value={f.message} onChange={set('message')} aria-describedby="message-err" />)}
        {serverError && <p role="alert" className="font-semibold text-red-700">{serverError}</p>}
        <button className="btn-primary" disabled={status === 'sending'}>{status === 'sending' ? <><Loader2 className="animate-spin" size={18} /> Sending…</> : 'Send message'}</button>
      </form>
    </div>
  );
}
