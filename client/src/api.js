import { useEffect, useState } from 'react';

export function useContent() {
  const [state, setState] = useState({ sections: null, error: null });

  useEffect(() => {
    const ctrl = new AbortController();
    fetch('/api/content', { signal: ctrl.signal })
      .then((r) => {
        if (!r.ok) throw new Error(`Request failed (${r.status})`);
        return r.json();
      })
      .then((data) => setState({ sections: data.sections, error: null }))
      .catch((err) => {
        if (err.name !== 'AbortError') setState({ sections: null, error: err });
      });
    return () => ctrl.abort();
  }, []);

  return state;
}

export async function sendMessage(payload) {
  const r = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) {
    const err = new Error(data.error || 'Could not send your message.');
    err.fields = data.errors || {};
    throw err;
  }
  return data;
}
