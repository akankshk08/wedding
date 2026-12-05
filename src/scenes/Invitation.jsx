import { motion } from 'framer-motion';
import { Plate } from '../components/Plate';
import { Sprite } from '../components/Sprite';
import { RevealText, FadeIn } from '../components/RevealText';
import { Calligraphy } from '../components/Calligraphy';
import { Divider } from '../components/Ornaments';

function Corner({ sprite, className, delay, from }) {
  return (
    <motion.div
      className={`card-piece ${className}`}
      initial={{ opacity: 0, ...from }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ delay, duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
    >
      <Sprite src={sprite.src} className="fill-contain" />
    </motion.div>
  );
}

/** Scene 4 — The Invitation: the parchment arch card with the couple's names written by pen. */
export default function Invitation({ asset, sprites, config, ...plate }) {
  const portrait = plate.orientation === 'portrait';
  const { bride, groom, messages } = config;
  return (
    <>
      <Plate
        asset={asset}
        camera={{ from: 1.0, to: 1.05, origin: '50% 50%', drift: 0 }}
        {...plate}
      />
      {portrait && (
        <div className="card-pieces" aria-hidden="true">
          <Corner
            sprite={sprites.flowersLeft}
            className="card-piece--tl"
            delay={0.2}
            from={{ x: -30 }}
          />
          <Corner
            sprite={sprites.flowersRight}
            className="card-piece--tr"
            delay={0.4}
            from={{ x: 30 }}
          />
          <Corner
            sprite={sprites.elephantLeft}
            className="card-piece--bl"
            delay={0.8}
            from={{ x: -60 }}
          />
          <Corner
            sprite={sprites.elephantRight}
            className="card-piece--br"
            delay={0.8}
            from={{ x: 60 }}
          />
        </div>
      )}
      <div className="text-block text-block--card">
        <RevealText
          as="p"
          className="caps card-families"
          text={messages.families}
          delay={0.4}
          stagger={0.06}
        />
        <RevealText
          as="p"
          className="serif card-lead"
          text={messages.invitation}
          delay={1.2}
          stagger={0.07}
        />
        <FadeIn delay={2.2} className="person">
          <Calligraphy
            as="h2"
            className="card-name"
            text={bride.fullName}
            delay={2.3}
            duration={2.2}
          />
          <RevealText as="p" className="serif parents" text={bride.parents} delay={4.2} />
        </FadeIn>
        <FadeIn delay={4.7} className="card-amp script" as="p">
          &amp;
        </FadeIn>
        <FadeIn delay={4.9} className="person">
          <Calligraphy
            as="h2"
            className="card-name"
            text={groom.fullName}
            delay={5}
            duration={2.2}
          />
          <RevealText as="p" className="serif parents" text={groom.parents} delay={6.9} />
        </FadeIn>
        <Divider delay={7.4} className="divider--dark" />
      </div>
    </>
  );
}
