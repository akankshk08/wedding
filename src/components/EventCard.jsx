import { Corner } from './Ornaments';

/** One event's details. All values are plain text from the config. */
export function EventCard({ event, featured = false }) {
  return (
    <article className={`event-card${featured ? ' event-card--featured' : ''}`}>
      <Corner className="corner--tl" />
      <Corner className="corner--br" />
      <h3 className="caps event-name">{event.name}</h3>
      {event.date && <p className="event-date">{event.date}</p>}
      {event.time && <p className="event-time">{event.time}</p>}
      {(event.venue || event.city) && (
        <p className="event-venue">{[event.venue, event.city].filter(Boolean).join(', ')}</p>
      )}
      {event.note && <p className="event-note">{event.note}</p>}
    </article>
  );
}
