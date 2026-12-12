import { useEffect, useState } from 'react';
import { getCrops } from './api.js';
export default function useCrops() {
  const [state, setState] = useState({ crops: [], loading: true, error: '' });
  useEffect(() => {
    getCrops().then((d) => setState({ crops: d.crops, loading: false, error: '' }))
      .catch((e) => setState({ crops: [], loading: false, error: e.message }));
  }, []);
  return state;
}
