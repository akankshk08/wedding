import { useEffect, useState } from 'react';

// Keeps decoded images alive for the whole session so scene changes never flash.
const cache = new Map();

function loadOne(url) {
  if (cache.has(url)) return cache.get(url);
  const img = new Image();
  img.decoding = 'async';
  const p = new Promise((resolve) => {
    img.onload = () =>
      (img.decode ? img.decode().catch(() => {}) : Promise.resolve()).then(resolve);
    img.onerror = () => resolve(); // a missing image must never block the invitation
  });
  img.src = url;
  const entry = { img, p };
  cache.set(url, entry);
  return entry;
}

/**
 * Preloads and decodes a list of image URLs.
 * Returns { progress: 0..1, done } with real progress (one step per decoded image).
 */
export function usePreloader(urls) {
  const key = urls.join('|');
  const [state, setState] = useState({ key: '', loaded: 0 });

  useEffect(() => {
    let alive = true;
    const list = key ? key.split('|') : [];
    let loaded = 0;
    list.forEach((url) =>
      loadOne(url).p.then(() => {
        loaded += 1;
        if (alive) setState({ key, loaded });
      }),
    );
    return () => {
      alive = false;
    };
  }, [key]);

  const total = urls.length || 1;
  const loaded = state.key === key ? state.loaded : 0;
  return { progress: Math.min(1, loaded / total), done: loaded >= urls.length };
}
