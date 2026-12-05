import { Plate } from '../components/Plate';
import { Glows } from '../components/Glows';
import { Curtains } from '../components/Curtains';
import { EventCard } from '../components/EventCard';
import { RevealText, FadeIn } from '../components/RevealText';
import { Petals } from '../components/Petals';

const LIGHTS = [
  [8, 87, 3.8],
  [93, 87, 3.8],
  [21.8, 53, 2.2],
  [78.2, 53, 2.2],
  [32.5, 80, 1.8],
  [67.5, 80, 1.8],
];

/** Scene 5 — The Sacred Vows: curtains part on the lakeside mandap; main ceremony details. */
export default function Vows({ asset, config, ...plate }) {
  const main = config.events.find((e) => e.main) || config.events[0];
  return (
    <>
      <Plate
        asset={asset}
        camera={{ from: 1.04, to: 1.12, origin: '50% 70%', drift: 0 }}
        {...plate}
      >
        <Glows points={LIGHTS} />
        <Glows points={[[50, 80, 7, 1.2]]} kind="fire" />
      </Plate>
      <div className="scrim scrim--top" />
      <Curtains delay={0.5} />
      <Petals count={12} seed={5} />
      <div className="text-block text-block--upper">
        <RevealText as="p" className="caps label" text="The Sacred Vows" delay={2.4} />
        {main && (
          <FadeIn delay={3} className="card-wrap">
            <EventCard event={main} featured />
          </FadeIn>
        )}
      </div>
    </>
  );
}
