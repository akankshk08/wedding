import { MapPin, RotateCcw } from 'lucide-react';
import { Plate, At } from '../components/Plate';
import { Sprite } from '../components/Sprite';
import { Glows } from '../components/Glows';
import { Petals } from '../components/Petals';
import { RevealText, FadeIn } from '../components/RevealText';
import { Calligraphy } from '../components/Calligraphy';
import { Emblem } from '../components/Ornaments';
import { safeHttpsUrl } from '../lib/safeUrl';

const BELL_IDS = ['bell1', 'bell2', 'bell3', 'bell4'];

/** Scene 9 — With Love: swinging bells, peacock, sunset. Thank-you, names and Replay. */
export default function Closing({ asset, sprites, config, onReplay, ...plate }) {
  const mapUrl = safeHttpsUrl(config.venue.mapUrl);
  return (
    <>
      <Plate
        asset={asset}
        camera={{ from: 1.02, to: 1.08, origin: '50% 45%', drift: 0.3 }}
        {...plate}
      >
        {BELL_IDS.map((id, i) => {
          const s = sprites[id];
          if (!s) return null;
          const [x0, y0, x1, y1] = s.box;
          const pivot = ((s.pivotX - x0) / (x1 - x0)) * 100;
          return (
            <At key={id} x={x0} y={y0} w={x1 - x0} h={y1 - y0}>
              <div
                className="swing"
                style={{
                  transformOrigin: `${pivot}% 0%`,
                  animationDelay: `${-i * 0.9}s`,
                  animationDuration: `${3.2 + i * 0.35}s`,
                }}
              >
                <Sprite src={s.src} className="fill" />
              </div>
            </At>
          );
        })}
        <Glows points={[[70.2, 71, 6, 1]]} kind="sun" />
      </Plate>
      <div className="scrim scrim--glow" />
      <Petals count={16} seed={9} />
      <div className="text-block text-block--closing text-block--on-light">
        <Emblem className="emblem--small" delay={0.4} />
        <RevealText
          as="p"
          className="serif lead lead--dark"
          text={config.messages.thankYou}
          delay={1.2}
        />
        <RevealText
          as="p"
          className="caps label label--dark"
          text={config.messages.closing}
          delay={2.4}
        />
        <Calligraphy
          as="h2"
          className="names names--closing names--dark"
          text={`${config.bride.name} & ${config.groom.name}`}
          delay={3}
          duration={2.4}
        />
        <FadeIn delay={5.2} className="closing-actions">
          <button type="button" className="btn btn--gold" onClick={onReplay}>
            <RotateCcw size={16} aria-hidden="true" /> Replay
          </button>
          {mapUrl && (
            <a className="btn btn--ghost" href={mapUrl} target="_blank" rel="noopener noreferrer">
              <MapPin size={16} aria-hidden="true" /> View on Map
            </a>
          )}
        </FadeIn>
      </div>
    </>
  );
}
