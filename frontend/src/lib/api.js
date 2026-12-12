const BASE = import.meta.env.VITE_API_URL || '';
const json = { 'Content-Type': 'application/json' };
export const TOKEN_KEY = 'shambafarm.token';
const token = () => { try { return localStorage.getItem(TOKEN_KEY); } catch { return null; } };

async function req(path, opts = {}) {
  const t = token();
  const headers = { ...(opts.headers || {}), ...(t ? { Authorization: `Bearer ${t}` } : {}) };
  let res;
  try { res = await fetch(BASE + path, { ...opts, headers }); }
  catch { throw new Error('Cannot reach the server. Check your internet connection and try again.'); }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Something went wrong. Please try again.');
  return data;
}
const post = (path, body) => req(path, { method: 'POST', headers: json, body: JSON.stringify(body) });

export const getCrops = () => req('/api/crops');
export const getDiseases = (crop) => req('/api/diseases?crop=' + encodeURIComponent(crop));
export const diagnose = (crop, symptoms) => post('/api/diagnose', { crop, symptoms });
export const getFaq = (q) => req('/api/faq?q=' + encodeURIComponent(q));
export const sendContact = (body) => post('/api/contact', body);
export const register = (body) => post('/api/auth/register', body);
export const login = (body) => post('/api/auth/login', body);
export const getMe = () => req('/api/auth/me');
export const getChecks = () => req('/api/checks');
export const clearChecks = () => req('/api/checks', { method: 'DELETE' });
