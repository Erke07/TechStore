// Loads JSON from an API URL and exposes loading, error, and data states.
import { useEffect, useState } from 'react';
export default function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      setLoading(true); setError('');
      try { const response = await fetch(url, { signal: controller.signal }); if (!response.ok) throw new Error('The request failed.'); setData(await response.json()); }
      catch (err) { if (err.name !== 'AbortError') setError(err.message || 'Please try again.'); }
      finally { if (!controller.signal.aborted) setLoading(false); }
    }
    load(); return () => controller.abort();
  }, [url]);
  return { data, loading, error };
}
