import { assetUrl } from '../lib/assets';

/** A transparent foreground image (decorative unless alt is given). */
export function Sprite({ src, alt = '', className = '', style }) {
  return (
    <img
      className={`sprite ${className}`}
      src={assetUrl(src)}
      alt={alt}
      aria-hidden={alt ? undefined : 'true'}
      draggable="false"
      style={style}
    />
  );
}
