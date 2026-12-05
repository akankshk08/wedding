import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Drives automatic scene progression.
 * durations: seconds per scene (0 = stay until the user acts, used for the last scene).
 * Returns the current index, a 0..1 progress for the current scene and controls.
 */
export function useTimeline(durations, { running }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const elapsed = useRef(0);
  const count = durations.length;

  const goTo = useCallback(
    (i) => {
      elapsed.current = 0;
      setProgress(0);
      setIndex(Math.max(0, Math.min(count - 1, i)));
    },
    [count],
  );

  useEffect(() => {
    if (!running || paused) return undefined;
    const dur = (durations[index] || 0) * 1000;
    let last = performance.now();
    let raf = 0;
    const tick = (now) => {
      elapsed.current += Math.min(now - last, 100); // ignore long gaps (background tab)
      last = now;
      if (dur > 0) {
        const p = Math.min(1, elapsed.current / dur);
        setProgress(p);
        if (p >= 1) {
          if (index < count - 1) goTo(index + 1);
          return;
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [running, paused, index, durations, count, goTo]);

  return {
    index,
    progress,
    paused,
    isLast: index === count - 1,
    goTo,
    next: () => goTo(index + 1),
    prev: () => goTo(index - 1),
    togglePause: () => setPaused((p) => !p),
    setPaused,
    replay: () => {
      setPaused(false);
      goTo(0);
    },
  };
}
