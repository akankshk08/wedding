import { motion } from 'framer-motion';
import { useMotionCtx } from './MotionContext';

/**
 * Script text that appears as if written with a pen: a left-to-right clip reveal
 * with a small glowing nib travelling along the stroke.
 */
export function Calligraphy({ text, as = 'h2', className = '', delay = 0, duration = 2.2 }) {
  const { reduced } = useMotionCtx();
  const Tag = as;
  if (!text) return null;
  if (reduced) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay, duration: 0.6 }}
      >
        <Tag className={`script ${className}`}>{text}</Tag>
      </motion.div>
    );
  }
  return (
    <div className="calligraphy">
      <motion.div
        className="calligraphy-ink"
        initial={{ clipPath: 'inset(-20% 100% -20% 0%)' }}
        animate={{ clipPath: 'inset(-20% -6% -20% 0%)' }}
        transition={{ delay, duration, ease: [0.45, 0.05, 0.35, 1] }}
      >
        <Tag className={`script ${className}`}>{text}</Tag>
      </motion.div>
      <motion.span
        className="nib"
        aria-hidden="true"
        initial={{ left: '0%', opacity: 0 }}
        animate={{ left: ['0%', '100%'], opacity: [0, 1, 1, 0] }}
        transition={{ delay, duration, ease: [0.45, 0.05, 0.35, 1], times: [0, 0.1, 0.85, 1] }}
      />
    </div>
  );
}
