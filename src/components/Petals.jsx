import { useMemo } from 'react';

// Small deterministic random so petals don't jump around between renders.
function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

const COLORS = ['#c8246b', '#e0457f', '#f06b8f', '#b81d52', '#f39ab0', '#ffb88a'];

/** Falling bougainvillea / rose petals drawn entirely in CSS. */
export function Petals({ count = 18, seed = 7, className = '' }) {
  const petals = useMemo(() => {
    const r = rng(seed);
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: r() * 100,
      size: 9 + r() * 12,
      delay: -r() * 14,
      fall: 9 + r() * 8,
      sway: 2.2 + r() * 2.4,
      drift: (r() - 0.5) * 18,
      spin: r() > 0.5 ? 1 : -1,
      color: COLORS[Math.floor(r() * COLORS.length)],
      opacity: 0.65 + r() * 0.35,
    }));
  }, [count, seed]);

  return (
    <div className={`petals ${className}`} aria-hidden="true">
      {petals.map((p) => (
        <span
          key={p.id}
          className="petal-fall"
          style={{
            left: `${p.left}%`,
            animationDuration: `${p.fall}s`,
            animationDelay: `${p.delay}s`,
            '--drift': `${p.drift}vw`,
          }}
        >
          <span
            className="petal-sway"
            style={{ animationDuration: `${p.sway}s`, animationDelay: `${p.delay}s` }}
          >
            <span
              className="petal"
              style={{
                width: p.size,
                height: p.size * 0.8,
                '--c': p.color,
                '--spin': p.spin,
                opacity: p.opacity,
                animationDuration: `${p.sway * 1.6}s`,
              }}
            />
          </span>
        </span>
      ))}
    </div>
  );
}
