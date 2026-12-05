import { useViewport } from './useViewport';

/** 'portrait' when the screen is taller than wide (phones), otherwise 'landscape'. */
export function orientationOf({ w, h }) {
  return h > w * 1.05 ? 'portrait' : 'landscape';
}

export function useOrientation() {
  const viewport = useViewport();
  return { orientation: orientationOf(viewport), viewport };
}
