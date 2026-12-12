import { createContext, useContext, useEffect, useState } from 'react';
import * as api from './api.js';

const Ctx = createContext(null);
export const useAuth = () => useContext(Ctx);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let t = null;
    try { t = localStorage.getItem(api.TOKEN_KEY); } catch { /* ignore */ }
    if (!t) { setReady(true); return; }
    api.getMe().then((d) => setUser(d.user)).catch(() => { try { localStorage.removeItem(api.TOKEN_KEY); } catch { /* ignore */ } }).finally(() => setReady(true));
  }, []);

  async function finish(call, body) {
    const d = await call(body);
    try { localStorage.setItem(api.TOKEN_KEY, d.token); } catch { /* ignore */ }
    setUser(d.user);
  }
  const value = {
    user, ready,
    login: (b) => finish(api.login, b),
    register: (b) => finish(api.register, b),
    logout: () => { try { localStorage.removeItem(api.TOKEN_KEY); } catch { /* ignore */ } setUser(null); },
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
