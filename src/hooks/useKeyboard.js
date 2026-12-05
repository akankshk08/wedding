import { useEffect, useRef } from 'react';

/** ← → change scene, Space pauses/resumes, M toggles music, R replays. */
export function useKeyboard(enabled, handlers) {
  const ref = useRef(handlers);
  useEffect(() => {
    ref.current = handlers;
  });
  useEffect(() => {
    if (!enabled) return undefined;
    const onKey = (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      const tag = e.target && e.target.tagName;
      const onButton = tag === 'BUTTON' || tag === 'A';
      const { timeline, music, replay } = ref.current;
      if (e.key === 'ArrowRight') timeline.next();
      else if (e.key === 'ArrowLeft') timeline.prev();
      else if ((e.key === ' ' || e.code === 'Space') && !onButton) timeline.togglePause();
      else if (e.key === 'm' || e.key === 'M') music.toggle();
      else if (e.key === 'r' || e.key === 'R') replay();
      else return;
      e.preventDefault();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [enabled]);
}
