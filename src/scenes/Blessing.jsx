import { Plate } from '../components/Plate';
import { Glows } from '../components/Glows';
import { Petals } from '../components/Petals';
import { RevealText } from '../components/RevealText';
import { Divider } from '../components/Ornaments';

const LAMPS = [
  [14, 86, 3.4],
  [37.3, 81, 2.8],
  [58, 89, 3.4],
  [97.4, 93, 4],
];

/** Scene 3 — Lakeside Blessing: pavilion over the lake, hilltop fort. */
export default function Blessing({ asset, config, ...plate }) {
  return (
    <>
      <Plate
        asset={asset}
        camera={{ from: 1.03, to: 1.13, origin: '70% 45%', drift: -0.6 }}
        {...plate}
      >
        <Glows points={LAMPS} />
      </Plate>
      <div className="scrim scrim--side" />
      <Petals count={10} seed={11} />
      <div className="text-block text-block--right">
        <RevealText as="p" className="caps label" text="With blessings" delay={0.5} />
        <RevealText
          as="p"
          className="serif lead"
          text={config.messages.blessing}
          delay={1.1}
          stagger={0.1}
        />
        <Divider delay={2.8} />
      </div>
    </>
  );
}
