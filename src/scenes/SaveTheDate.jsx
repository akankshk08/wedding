import { Plate } from '../components/Plate';
import { Glows } from '../components/Glows';
import { Petals } from '../components/Petals';
import { RevealText, FadeIn } from '../components/RevealText';
import { Calligraphy } from '../components/Calligraphy';
import { Divider } from '../components/Ornaments';

/** Scene 7 — Save the Date: the couple on the balcony facing the lake palace. */
export default function SaveTheDate({ asset, config, ...plate }) {
  return (
    <>
      <Plate
        asset={asset}
        camera={{ from: 1.02, to: 1.1, origin: '45% 40%', drift: -0.5 }}
        {...plate}
      >
        <Glows
          points={[
            [80, 58, 14, 0.5],
            [90, 40, 10, 0.35],
          ]}
          kind="haze"
        />
      </Plate>
      <div className="scrim scrim--top-right" />
      <Petals count={10} seed={21} />
      <div className="text-block text-block--top-right">
        <Calligraphy
          as="h2"
          className="std-title"
          text={config.messages.saveTheDate}
          delay={0.5}
          duration={2.2}
        />
        <Divider delay={2.4} />
        <FadeIn delay={2.8} as="p" className="caps big-date" y={10}>
          {config.saveTheDate.date}
        </FadeIn>
        <RevealText as="p" className="serif place" text={config.saveTheDate.place} delay={3.6} />
      </div>
    </>
  );
}
