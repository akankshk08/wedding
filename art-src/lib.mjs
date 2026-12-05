// Image helpers for the art pipeline (sharp only, no browser needed).
import sharp from 'sharp';

/** Load an image as raw RGB(A) pixels. */
export async function raw(input, channels = 3) {
  let img = sharp(input);
  img = channels === 4 ? img.ensureAlpha() : img.removeAlpha();
  const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });
  return { data, w: info.width, h: info.height, c: info.channels };
}

export const toSharp = (r) => sharp(r.data, { raw: { width: r.w, height: r.h, channels: r.c } });

/** Separable box blur of a single-channel Float32Array (radius in px), run `passes` times. */
export function blurMask(mask, w, h, radius, passes = 2) {
  let a = mask;
  for (let p = 0; p < passes; p += 1) {
    const b = new Float32Array(a.length);
    for (let y = 0; y < h; y += 1) {
      let s = 0;
      for (let x = -radius; x <= radius; x += 1) s += a[y * w + Math.max(0, Math.min(w - 1, x))];
      for (let x = 0; x < w; x += 1) {
        b[y * w + x] = s / (2 * radius + 1);
        s += a[y * w + Math.min(w - 1, x + radius + 1)] - a[y * w + Math.max(0, x - radius)];
      }
    }
    const c = new Float32Array(a.length);
    for (let x = 0; x < w; x += 1) {
      let s = 0;
      for (let y = -radius; y <= radius; y += 1) s += b[Math.max(0, Math.min(h - 1, y)) * w + x];
      for (let y = 0; y < h; y += 1) {
        c[y * w + x] = s / (2 * radius + 1);
        s += b[Math.min(h - 1, y + radius + 1) * w + x] - b[Math.max(0, y - radius) * w + x];
      }
    }
    a = c;
  }
  return a;
}

/** Percent box → pixel box. */
export function pxBox(img, [x0, y0, x1, y1]) {
  const L = Math.round((x0 / 100) * img.w);
  const T = Math.round((y0 / 100) * img.h);
  return { L, T, W: Math.round((x1 / 100) * img.w) - L, H: Math.round((y1 / 100) * img.h) - T };
}

/**
 * Lift a hanging brass object (bell + chain) off a smooth sky.
 * Detection is by colour (brass and iron are much darker/less blue than the pink sky), limited to
 * a narrow chain band near the top, then reduced to the one shape that holds the bell body.
 * The hole is filled by diffusing the surrounding sky inwards. Returns { sprite, plate }.
 */
export function liftFromSky(img, box, pivotX) {
  const { L, T, W, H } = pxBox(img, box);
  const px = (x, y, k) => img.data[((T + y) * img.w + (L + x)) * img.c + k];
  const mask = new Float32Array(W * H);
  const pivot = Math.round(((pivotX - box[0]) / (box[2] - box[0])) * W);
  const chainHalf = Math.max(4, Math.round(W * 0.1));
  for (let y = 0; y < H; y += 1) {
    for (let x = 0; x < W; x += 1) {
      const r = px(x, y, 0);
      const g = px(x, y, 1);
      const b = px(x, y, 2);
      const lum = 0.3 * r + 0.59 * g + 0.11 * b;
      let obj = b < 135 || lum < 160 || r - b > 105;
      if (y < H * 0.3 && Math.abs(x - pivot) > chainHalf) obj = false;
      mask[y * W + x] = obj ? 1 : 0;
    }
  }
  keepComponent(mask, W, H, pivot, Math.round(H * 0.72));
  fillHoles(mask, W, H);
  const hard = blurMask(mask, W, H, 3, 1).map((v) => (v > 0.04 ? 1 : 0)); // include halo
  const soft = blurMask(hard, W, H, 1, 2);
  const fill = blurMask(hard, W, H, 4, 1).map((v) => (v > 0.02 ? 1 : 0));

  const sprite = Buffer.alloc(W * H * 4);
  for (let i = 0; i < W * H; i += 1) {
    const x = i % W;
    const y = (i - x) / W;
    for (let k = 0; k < 3; k += 1) sprite[i * 4 + k] = px(x, y, k);
    sprite[i * 4 + 3] = Math.round(Math.min(1, soft[i] * 1.1) * 255);
  }
  const plate = Buffer.from(img.data);
  diffuseFill(plate, img.w, img.h, img.c, L, T, W, H, fill);
  return {
    sprite: { data: sprite, w: W, h: H, c: 4 },
    plate: { data: plate, w: img.w, h: img.h, c: img.c },
  };
}

/** Fill masked pixels inside the box by repeated neighbour averaging (smooth sky inpaint). */
function diffuseFill(buf, iw, ih, c, L, T, W, H, mask) {
  const idx = (x, y) => ((T + y) * iw + (L + x)) * c;
  // Start from a row-wise blend of the nearest unmasked pixels, then relax.
  for (let y = 0; y < H; y += 1) {
    for (let x = 0; x < W; x += 1) {
      if (!mask[y * W + x]) continue;
      let a = x;
      while (a >= 0 && mask[y * W + a]) a -= 1;
      let b = x;
      while (b < W && mask[y * W + b]) b += 1;
      for (let k = 0; k < 3; k += 1) {
        const va = a >= 0 ? buf[idx(a, y) + k] : buf[idx(Math.min(W - 1, b), y) + k];
        const vb = b < W ? buf[idx(b, y) + k] : va;
        const t = b - a > 0 ? (x - a) / (b - a) : 0.5;
        buf[idx(x, y) + k] = Math.round(va * (1 - t) + vb * t);
      }
    }
  }
  for (let it = 0; it < 600; it += 1) {
    for (let y = 0; y < H; y += 1) {
      for (let x = 0; x < W; x += 1) {
        if (!mask[y * W + x]) continue;
        for (let k = 0; k < 3; k += 1) {
          let s = 0;
          let n = 0;
          for (const [dx, dy] of [
            [1, 0],
            [-1, 0],
            [0, 1],
            [0, -1],
          ]) {
            const nx = L + x + dx;
            const ny = T + y + dy;
            if (nx < 0 || ny < 0 || nx >= iw || ny >= ih) continue;
            s += buf[(ny * iw + nx) * c + k];
            n += 1;
          }
          buf[idx(x, y) + k] = Math.round(s / n);
        }
      }
    }
  }
}

/** Mark enclosed holes inside the mask as part of it. */
function fillHoles(mask, W, H) {
  const outside = new Uint8Array(W * H);
  const stack = [];
  for (let x = 0; x < W; x += 1) stack.push(x, (H - 1) * W + x);
  for (let y = 0; y < H; y += 1) stack.push(y * W, y * W + W - 1);
  while (stack.length) {
    const i = stack.pop();
    if (outside[i] || mask[i]) continue;
    outside[i] = 1;
    const x = i % W;
    const y = (i - x) / W;
    if (x > 0) stack.push(i - 1);
    if (x < W - 1) stack.push(i + 1);
    if (y > 0) stack.push(i - W);
    if (y < H - 1) stack.push(i + W);
  }
  for (let i = 0; i < mask.length; i += 1) if (!outside[i]) mask[i] = 1;
}

/** Crop a box with softly feathered edges (alpha fades to 0 at the borders). */
export function featherCrop(img, box, feather = 0.18) {
  const { L, T, W, H } = pxBox(img, box);
  const out = Buffer.alloc(W * H * 4);
  const fx = W * feather;
  const fy = H * feather;
  const ease = (v) => v * v * (3 - 2 * v);
  for (let y = 0; y < H; y += 1) {
    for (let x = 0; x < W; x += 1) {
      const ax = ease(Math.min(1, Math.min(x, W - 1 - x) / fx));
      const ay = ease(Math.min(1, Math.min(y, H - 1 - y) / fy));
      const o = ((T + y) * img.w + (L + x)) * img.c;
      const i = (y * W + x) * 4;
      for (let k = 0; k < 3; k += 1) out[i + k] = img.data[o + k];
      out[i + 3] = Math.round(ax * ay * 255);
    }
  }
  return { data: out, w: W, h: H, c: 4 };
}

/** Zero every mask pixel not 8-connected to the seed (searches near the seed if it is empty). */
function keepComponent(mask, W, H, sx, sy) {
  let seed = -1;
  for (let r = 0; r < 12 && seed < 0; r += 1) {
    for (let dy = -r; dy <= r && seed < 0; dy += 1) {
      for (let dx = -r; dx <= r && seed < 0; dx += 1) {
        const x = sx + dx;
        const y = sy + dy;
        if (x >= 0 && y >= 0 && x < W && y < H && mask[y * W + x]) seed = y * W + x;
      }
    }
  }
  const keep = new Uint8Array(W * H);
  if (seed >= 0) {
    const stack = [seed];
    keep[seed] = 1;
    while (stack.length) {
      const i = stack.pop();
      const x = i % W;
      const y = (i - x) / W;
      for (let dy = -1; dy <= 1; dy += 1) {
        for (let dx = -1; dx <= 1; dx += 1) {
          const nx = x + dx;
          const ny = y + dy;
          const j = ny * W + nx;
          if (nx >= 0 && ny >= 0 && nx < W && ny < H && mask[j] && !keep[j]) {
            keep[j] = 1;
            stack.push(j);
          }
        }
      }
    }
  }
  for (let i = 0; i < mask.length; i += 1) mask[i] = keep[i];
}
