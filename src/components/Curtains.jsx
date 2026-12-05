import { motion } from 'framer-motion';
import { useMotionCtx } from './MotionContext';

function Drape({ side, delay }) {
  const { reduced } = useMotionCtx();
  const left = side === 'left';
  return (
    <motion.div
      className={`drape drape--${side}`}
      initial={{ x: 0, skewY: 0 }}
      animate={reduced ? { opacity: 0 } : { x: left ? '-104%' : '104%', skewY: left ? -2 : 2 }}
      transition={{ delay, duration: reduced ? 0.8 : 3.2, ease: [0.65, 0, 0.35, 1] }}
      aria-hidden="true"
    >
      <span className="drape-folds" />
      <span className="drape-hem" />
      <span className={`drape-tie drape-tie--${side}`} />
    </motion.div>
  );
}

/** Ivory silk curtains (pure CSS) that part to reveal the mandap. */
export function Curtains({ delay = 0.6 }) {
  return (
    <div className="curtains">
      <Drape side="left" delay={delay} />
      <Drape side="right" delay={delay} />
      <div className="curtain-valance" aria-hidden="true" />
    </div>
  );
}
