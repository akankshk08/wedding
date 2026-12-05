import { assetUrl } from '../lib/assets';
import { Layer } from './Layer';

/**
 * A scene background plate with a slow cinematic camera move.
 *
 * The image's full frame is the "world" (overlay children use % of it).
 * On landscape screens the whole frame covers the screen. On portrait screens a separately
 * exported portrait crop (asset.crop = [x0, x1] as fractions of the width) covers the screen,
 * and the camera drifts gently across it so nothing important is lost on phones.
 *
 * camera: { from: scale, to: scale, origin: 'x% y%', drift: -1..1 (portrait pan direction) }
 */
export function Plate({ asset, orientation, viewport, duration, camera = {}, alt = '', children }) {
  const portrait = orientation === 'portrait' && asset.port;
  const [x0, x1] = portrait ? asset.crop : [0, 1];
  const span = x1 - x0;
  const regionAspect = (asset.w / asset.h) * span;
  const { w: vw, h: vh } = viewport;

  let sw;
  let sh;
  if (vw / vh > regionAspect) {
    sw = vw;
    sh = vw / regionAspect;
  } else {
    sh = vh;
    sw = vh * regionAspect;
  }
  const worldW = sw / span;
  const overflowX = Math.max(0, sw - vw);
  const drift = camera.drift ?? 1;
  const pan = portrait ? overflowX * 0.32 : 0;

  const style = {
    width: sw,
    height: sh,
    left: (vw - sw) / 2,
    top: (vh - sh) / 2,
    '--dur': `${Math.max(6, duration + 2)}s`,
    '--s0': camera.from ?? 1.04,
    '--s1': camera.to ?? 1.12,
    '--px0': `${pan * drift}px`,
    '--px1': `${-pan * drift}px`,
    transformOrigin: camera.origin ?? '50% 50%',
  };

  return (
    <Layer depth={6} className="plate-layer">
      <div className="plate" style={style}>
        <div className="plate-world" style={{ width: worldW, left: -x0 * worldW }}>
          <img
            className="plate-img"
            src={assetUrl(portrait ? asset.port : asset.land)}
            alt={alt}
            draggable="false"
            style={{ left: `${x0 * 100}%`, width: `${span * 100}%` }}
          />
          {children}
        </div>
      </div>
    </Layer>
  );
}

/** Absolutely positioned element in world (% of the full image) coordinates. */
export function At({ x, y, w, h, className = '', style, children }) {
  return (
    <div
      className={`at ${className}`}
      style={{
        left: `${x}%`,
        top: `${y}%`,
        width: w != null ? `${w}%` : undefined,
        height: h != null ? `${h}%` : undefined,
        ...style,
      }}
    >
      {children}
    </div>
  );
}
