import { motion } from 'framer-motion';
import { useMotionCtx } from './MotionContext';

/**
 * Reveals plain text word by word (soft rise + un-blur). Text is never parsed as HTML.
 * as: element tag; delay/stagger in seconds.
 */
export function RevealText({ text, as = 'p', className = '', delay = 0, stagger = 0.08 }) {
  const { reduced } = useMotionCtx();
  const Tag = motion[as] || motion.p;
  if (!text) return null;
  const words = String(text).split(/\s+/).filter(Boolean);
  return (
    <Tag className={className} aria-label={String(text)}>
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          className="word"
          aria-hidden="true"
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: '0.45em', filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{
            duration: reduced ? 0.4 : 0.9,
            delay: delay + (reduced ? 0 : i * stagger),
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {word}
          {i < words.length - 1 ? ' ' : ''}
        </motion.span>
      ))}
    </Tag>
  );
}

/** A simple fade-up block for groups of content (cards, buttons). */
export function FadeIn({ delay = 0, className = '', children, as = 'div', y = 18 }) {
  const { reduced } = useMotionCtx();
  const Tag = motion[as] || motion.div;
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: reduced ? 0 : y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduced ? 0.4 : 1, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}
