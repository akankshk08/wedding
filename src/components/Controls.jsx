import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';

/** Bottom HUD: clickable scene progress, prev/next, pause, music and replay. */
export function Controls({ scenes, timeline, music }) {
  const { index, progress, paused } = timeline;
  return (
    <nav className="hud" aria-label="Invitation controls">
      <ol className="hud-progress">
        {scenes.map((s, i) => {
          const fill = i < index ? 1 : i === index ? (s.duration ? progress : 1) : 0;
          return (
            <li key={s.id}>
              <button
                type="button"
                className={`hud-seg${i === index ? ' is-current' : ''}`}
                onClick={() => timeline.goTo(i)}
                aria-label={`Scene ${i + 1}: ${s.title}`}
                aria-current={i === index ? 'step' : undefined}
              >
                <span className="hud-seg-fill" style={{ transform: `scaleX(${fill})` }} />
              </button>
            </li>
          );
        })}
      </ol>
      <div className="hud-buttons">
        <button
          type="button"
          className="hud-btn"
          onClick={timeline.prev}
          disabled={index === 0}
          aria-label="Previous scene"
        >
          <ChevronLeft size={20} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="hud-btn"
          onClick={timeline.togglePause}
          aria-label={paused ? 'Resume' : 'Pause'}
          aria-pressed={paused}
        >
          {paused ? <Play size={18} aria-hidden="true" /> : <Pause size={18} aria-hidden="true" />}
        </button>
        <button
          type="button"
          className="hud-btn"
          onClick={timeline.next}
          disabled={timeline.isLast}
          aria-label="Next scene"
        >
          <ChevronRight size={20} aria-hidden="true" />
        </button>
        {music.available && (
          <button
            type="button"
            className="hud-btn"
            onClick={music.toggle}
            aria-label={music.on ? 'Turn music off' : 'Turn music on'}
            aria-pressed={music.on}
          >
            {music.on ? (
              <Volume2 size={18} aria-hidden="true" />
            ) : (
              <VolumeX size={18} aria-hidden="true" />
            )}
          </button>
        )}
        <button
          type="button"
          className="hud-btn"
          onClick={timeline.replay}
          aria-label="Replay from the start"
        >
          <RotateCcw size={17} aria-hidden="true" />
        </button>
      </div>
    </nav>
  );
}
