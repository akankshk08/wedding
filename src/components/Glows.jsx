/**
 * Warm flickering lamp glows placed over the painted lamps (world % coordinates).
 * Each glow: [x, y, size (% of image width), strength 0..1]. Flicker is pure CSS.
 */
export function Glows({ points, kind = 'lamp' }) {
  return points.map(([x, y, size, strength = 1], i) => (
    <span
      key={`${x}-${y}`}
      className={`glow glow--${kind}`}
      style={{
        left: `${x}%`,
        top: `${y}%`,
        width: `${size}%`,
        '--strength': strength,
        animationDelay: `${(i * 0.37) % 1.7}s`,
        animationDuration: `${1.6 + ((i * 0.53) % 1.4)}s`,
      }}
      aria-hidden="true"
    />
  ));
}
