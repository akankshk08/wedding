import { motion } from 'framer-motion';
import { Plate, At } from '../components/Plate';
import { Glows } from '../components/Glows';
import { Sprite } from '../components/Sprite';
import { RevealText } from '../components/RevealText';
import { Emblem } from '../components/Ornaments';
import { useMotionCtx } from '../components/MotionContext';
import { DOOR_PATH, DOOR_LEFT, DOOR_RIGHT } from '../config/artGeometry';

const OPEN_AT = 1.4;

function Leaf({ sprite, box, side }) {
  const { reduced } = useMotionCtx();
  const left = side === 'left';
  return (
    <At x={box[0]} y={box[1]} w={box[2] - box[0]} h={box[3] - box[1]} className="door-hinge">
      <motion.div
        className="door-leaf"
        // Doors swing inward (away from the guest) with real perspective.
        style={{ transformOrigin: left ? '0% 50%' : '100% 50%', transformPerspective: 1500 }}
        initial={{ rotateY: 0, filter: 'brightness(1)' }}
        animate={
          reduced ? { opacity: 0 } : { rotateY: left ? 68 : -68, filter: 'brightness(0.62)' }
        }
        transition={{ delay: OPEN_AT, duration: reduced ? 1 : 3.4, ease: [0.55, 0, 0.25, 1] }}
      >
        <Sprite src={sprite.src} className="fill" />
      </motion.div>
    </At>
  );
}

/** Scene 2 — The Grand Doors: carved doors swing open into warm light. */
export default function Doors({ asset, sprites, config, ...plate }) {
  return (
    <>
      <Plate asset={asset} camera={{ from: 1.0, to: 1.1, origin: '50% 55%', drift: 0 }} {...plate}>
        <motion.svg
          className="door-light"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: OPEN_AT + 0.3, duration: 2.4 }}
        >
          <defs>
            <radialGradient id="doorGlow" cx="50%" cy="58%" r="62%">
              <stop offset="0%" stopColor="#fff7e6" />
              <stop offset="45%" stopColor="#ffd99a" />
              <stop offset="100%" stopColor="#e98d5a" />
            </radialGradient>
          </defs>
          <path d={DOOR_PATH} fill="url(#doorGlow)" />
        </motion.svg>
        <div className="door-stage">
          <Leaf sprite={sprites.doorLeft} box={DOOR_LEFT} side="left" />
          <Leaf sprite={sprites.doorRight} box={DOOR_RIGHT} side="right" />
        </div>
        <Glows
          points={[
            [95.5, 52, 5, 1],
            [5, 82, 2.4, 0.8],
            [95.5, 81, 2.4, 0.8],
          ]}
        />
      </Plate>
      <motion.div
        className="door-rays"
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: OPEN_AT + 1, duration: 3 }}
      />
      <div className="text-block text-block--center text-block--on-light">
        <Emblem className="emblem--small" delay={OPEN_AT + 1.6} />
        <RevealText
          as="p"
          className="caps label label--dark"
          text="Welcome"
          delay={OPEN_AT + 2.2}
        />
        <RevealText
          as="p"
          className="serif lead lead--dark"
          text={config.messages.welcome}
          delay={OPEN_AT + 2.8}
        />
      </div>
    </>
  );
}
