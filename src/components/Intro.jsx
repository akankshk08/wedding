import { AnimatePresence, motion } from 'framer-motion';
import { Emblem } from './Ornaments';

/** Loading screen with real preload progress, then the "Open Invitation" button. */
export function Intro({ progress, ready, onOpen, bride, groom }) {
  const pct = Math.round(progress * 100);
  return (
    <motion.section
      className="intro"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 1.2, ease: 'easeInOut' }}
    >
      <div className="intro-inner">
        <Emblem className="intro-emblem" />
        <p className="caps intro-label">You are invited</p>
        <h1 className="script intro-names">
          {bride} <span className="amp">&amp;</span> {groom}
        </h1>
        <div className="intro-action">
          <AnimatePresence mode="wait" initial={false}>
            {ready ? (
              <motion.button
                key="open"
                type="button"
                className="btn btn--gold"
                onClick={onOpen}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                autoFocus
              >
                Open Invitation
              </motion.button>
            ) : (
              <motion.div key="load" className="loader" exit={{ opacity: 0 }}>
                <div
                  className="loader-bar"
                  role="progressbar"
                  aria-label="Loading the invitation"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={pct}
                >
                  <span style={{ transform: `scaleX(${progress})` }} />
                </div>
                <p className="loader-text">Preparing your invitation… {pct}%</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <p className="intro-hint">Best with sound on</p>
      </div>
    </motion.section>
  );
}
