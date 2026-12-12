const KEY = 'shambafarm.history';
export const getHistory = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
export const addHistory = (entry) => {
  try { localStorage.setItem(KEY, JSON.stringify([entry, ...getHistory()].slice(0, 20))); } catch { /* storage unavailable */ }
};
export const clearHistory = () => { try { localStorage.removeItem(KEY); } catch { /* ignore */ } };
