import { MapPin } from 'lucide-react';
import { Plate } from '../components/Plate';
import { Glows } from '../components/Glows';
import { RevealText, FadeIn } from '../components/RevealText';
import { Divider } from '../components/Ornaments';
import { safeHttpsUrl } from '../lib/safeUrl';

/** Scene 8 — The Venue: the island lake palace from a jharokha. */
export default function Venue({ asset, config, ...plate }) {
  const { venue, messages } = config;
  const mapUrl = safeHttpsUrl(venue.mapUrl);
  return (
    <>
      <Plate
        asset={asset}
        camera={{ from: 1.12, to: 1.02, origin: '50% 55%', drift: 0.5 }}
        {...plate}
      >
        <Glows
          points={[
            [30.3, 87, 4],
            [69.3, 86.5, 4],
          ]}
        />
        <Glows points={[[48, 55, 26, 0.45]]} kind="haze" />
      </Plate>
      <div className="scrim scrim--top" />
      <div className="text-block text-block--top">
        <RevealText as="p" className="caps label" text={messages.venueTitle} delay={0.5} />
        <RevealText as="h2" className="serif venue-name" text={venue.name} delay={1} />
        <Divider delay={2} />
        <RevealText as="p" className="serif address" text={venue.address} delay={2.4} />
        <RevealText as="p" className="serif address" text={venue.city} delay={2.8} />
        {mapUrl && (
          <FadeIn delay={3.4}>
            <a className="btn btn--ghost" href={mapUrl} target="_blank" rel="noopener noreferrer">
              <MapPin size={16} aria-hidden="true" /> View on Map
            </a>
          </FadeIn>
        )}
      </div>
    </>
  );
}
