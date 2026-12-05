import { motion, useTransform } from 'framer-motion';
import { useMotionCtx } from './MotionContext';

const ZERO = { get: () => 0, on: () => () => {} };

/**
 * Parallax layer: moves opposite to the pointer by `depth` pixels (desktop only).
 * Background ≈ 6, midground ≈ 14, foreground ≈ 26.
 */
export function Layer({ depth = 10, className = '', style, children }) {
  const { pointer } = useMotionCtx();
  const px = pointer ? pointer.x : ZERO;
  const py = pointer ? pointer.y : ZERO;
  const x = useTransform(px, (v) => v * -depth);
  const y = useTransform(py, (v) => v * -depth * 0.6);
  return (
    <motion.div className={`layer ${className}`} style={{ ...style, x, y }}>
      {children}
    </motion.div>
  );
}
