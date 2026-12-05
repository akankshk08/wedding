import { motion } from 'framer-motion';
import { useMotionCtx } from './MotionContext';

function Draw({ d, delay, duration = 1.8, width = 1.4 }) {
  const { reduced } = useMotionCtx();
  return (
    <motion.path
      d={d}
      fill="none"
      stroke="currentColor"
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={{ pathLength: reduced ? 1 : 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{ delay, duration: reduced ? 0.4 : duration, ease: 'easeInOut' }}
    />
  );
}

/** Gold line divider with a lotus bud in the centre that draws itself. */
export function Divider({ delay = 0, className = '' }) {
  return (
    <svg className={`divider ${className}`} viewBox="0 0 240 28" aria-hidden="true">
      <Draw d="M8 14 H92" delay={delay} duration={1.2} width={1} />
      <Draw d="M232 14 H148" delay={delay} duration={1.2} width={1} />
      <Draw d="M120 3 C110 10 110 19 120 25 C130 19 130 10 120 3 Z" delay={delay + 0.3} />
      <Draw d="M120 25 C112 22 102 19 96 14 C104 12 112 15 120 25" delay={delay + 0.5} />
      <Draw d="M120 25 C128 22 138 19 144 14 C136 12 128 15 120 25" delay={delay + 0.5} />
      <Draw
        d="M88 14 l4 -3 l4 3 l-4 3 z M152 14 l-4 -3 l-4 3 l4 3 z"
        delay={delay + 0.8}
        width={1}
      />
    </svg>
  );
}

/** Line-art palace arch with a hanging lamp — the invitation's emblem, drawn stroke by stroke. */
export function Emblem({ delay = 0, className = '' }) {
  const arch =
    'M20 112 V58 C20 50 26 46 30 44 C30 36 36 30 42 30 C44 22 50 16 56 16 C58 8 64 4 70 2 ' +
    'C76 4 82 8 84 16 C90 16 96 22 98 30 C104 30 110 36 110 44 C114 46 120 50 120 58 V112';
  return (
    <svg className={`emblem ${className}`} viewBox="0 0 140 120" aria-hidden="true">
      <Draw d={arch} delay={delay} duration={2.4} />
      <Draw d="M10 114 H130" delay={delay + 0.6} duration={1.2} width={1} />
      <Draw d="M70 2 V40" delay={delay + 1.2} duration={0.6} width={1} />
      <Draw
        d="M58 52 C58 44 64 40 70 40 C76 40 82 44 82 52 L78 62 H62 Z M62 62 C64 70 76 70 78 62 M70 70 V78"
        delay={delay + 1.6}
        duration={1.6}
      />
      <Draw d="M70 78 C66 82 66 86 70 90 C74 86 74 82 70 78 Z" delay={delay + 2.4} duration={0.8} />
    </svg>
  );
}

/** Corner flourish used on cards. */
export function Corner({ className = '' }) {
  return (
    <svg className={`corner ${className}`} viewBox="0 0 40 40" aria-hidden="true">
      <path
        d="M2 38 V14 C2 7 7 2 14 2 H38 M8 38 V18 C8 12 12 8 18 8 H38 M14 20 c3 -6 9 -6 6 0 c-3 4 -8 2 -6 0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      />
    </svg>
  );
}
