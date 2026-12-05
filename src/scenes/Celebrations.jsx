import { Plate } from '../components/Plate';
import { Glows } from '../components/Glows';
import { EventCard } from '../components/EventCard';
import { RevealText, FadeIn } from '../components/RevealText';

const DIYAS = [
  [9, 79, 4.5],
  [24.2, 68.5, 2.6],
  [31.5, 62, 3],
  [36.3, 63, 2.4],
  [43.8, 64, 1.8],
  [60, 63, 1.8],
  [67, 63, 2.2],
  [72.4, 63, 2.6],
  [79.8, 66, 3],
  [95, 79, 4.5],
  [52.2, 58, 1.6],
];

/** Scene 6 — The Celebrations: the courtyard pool; one card per (other) event. */
export default function Celebrations({ asset, config, ...plate }) {
  const others = config.events.filter((e) => !e.main);
  const list = others.length ? others : config.events;
  return (
    <>
      <Plate
        asset={asset}
        camera={{ from: 1.05, to: 1.14, origin: '50% 60%', drift: 0.5 }}
        {...plate}
      >
        <Glows points={DIYAS} />
      </Plate>
      <div className="scrim scrim--full" />
      <div className="text-block text-block--events">
        <RevealText
          as="h2"
          className="caps label label--lg"
          text={config.messages.celebrationsTitle}
          delay={0.4}
        />
        <div className={`event-grid event-grid--${Math.min(list.length, 4)}`}>
          {list.map((event, i) => (
            <FadeIn key={`${event.name}-${i}`} delay={1 + i * 0.45}>
              <EventCard event={event} />
            </FadeIn>
          ))}
        </div>
      </div>
    </>
  );
}
