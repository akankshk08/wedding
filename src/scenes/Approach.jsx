import { Plate } from '../components/Plate';
import { Glows } from '../components/Glows';
import { Petals } from '../components/Petals';
import { RevealText } from '../components/RevealText';
import { Calligraphy } from '../components/Calligraphy';
import { Divider } from '../components/Ornaments';

const LANTERNS = [
  [18, 83, 4.5],
  [26.5, 81, 3.8],
  [32.6, 79, 3],
  [36.4, 78, 2.4],
  [39, 77, 2],
  [61.5, 77, 2],
  [67, 77.5, 2.4],
  [70.2, 78.5, 3],
  [75.5, 80.5, 3.8],
  [83, 82, 4.5],
];

/** Scene 1 — The Approach: lantern-lit carpet to the palace. Title + names. */
export default function Approach({ asset, config, ...plate }) {
  return (
    <>
      <Plate
        asset={asset}
        camera={{ from: 1.02, to: 1.14, origin: '50% 62%', drift: 0.4 }}
        {...plate}
      >
        <Glows points={LANTERNS} />
      </Plate>
      <div className="scrim scrim--top" />
      <Petals count={14} seed={3} />
      <div className="text-block text-block--top">
        <RevealText as="p" className="caps label" text={config.occasionLabel} delay={0.6} />
        <Calligraphy
          as="h1"
          className="names"
          text={`${config.bride.name} & ${config.groom.name}`}
          delay={1.4}
          duration={2.6}
        />
        <Divider delay={3.4} />
        <RevealText as="p" className="serif tagline" text={config.tagline} delay={3.8} />
      </div>
    </>
  );
}
