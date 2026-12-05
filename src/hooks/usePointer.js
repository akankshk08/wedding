import { useEffect } from 'react';
import { useMotionValue, useSpring } from 'framer-motion';

/**
 * Pointer position as smoothed motion values in the range -1..1.
 * Only active for mouse/trackpad (fine pointers) and when motion is allowed.
 */
export function usePointer(enabled) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 40, damping: 18, mass: 0.8 });
  const sy = useSpring(y, { stiffness: 40, damping: 18, mass: 0.8 });

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    if (!enabled || !fine) return undefined;
    const onMove = (e) => {
      x.set((e.clientX / window.innerWidth) * 2 - 1);
      y.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [enabled, x, y]);

  return { x: sx, y: sy };
}
