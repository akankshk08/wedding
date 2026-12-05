/*
 * Art pipeline — run with `npm run art`.
 *
 * Source: art-src/source/design-board.webp (the couple's own 3×3 design board).
 *  1. Cuts the nine panels out of the board.
 *  2. Uses the 4× AI-upscaled panels from art-src/.cache/up/ when present
 *     (made by `python art-src/upscale.py`), otherwise a Lanczos 4× resize.
 *  3. Writes a landscape plate and a separately cropped portrait plate per scene.
 *  4. Cuts transparent sprites: the two door leaves, four swinging bells (and paints them
 *     out of the plate), and card corner pieces for phones.
 *  5. Writes the OG share image and src/config/assets.generated.json.
 */
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';
import { raw, toSharp, liftFromSky, featherCrop, pxBox } from './lib.mjs';
import { DOOR_PATH, DOOR_LEFT, DOOR_RIGHT, BELLS, CARD_PIECES } from '../src/config/artGeometry.js';

const BOARD = 'art-src/source/design-board.webp';
const CACHE = 'art-src/.cache';
const OUT_BG = 'public/assets/backgrounds';
const OUT_SP = 'public/assets/sprites';
const WEBP = { quality: 82, effort: 6, smartSubsample: true };
const WEBP_ALPHA = { quality: 85, alphaQuality: 90, effort: 6 };

// Panel gutters measured on the board (pixels).
const COLS = [
  [0, 544],
  [555, 1113],
  [1125, 1671],
];
const ROWS = [
  [0, 307],
  [316, 611],
  [621, 940],
];

// Scene id, panel number, portrait crop [x0, x1] as fractions of the width.
const SCENES = [
  ['approach', 1, [0.28, 0.72]],
  ['doors', 2, [0.28, 0.72]],
  ['blessing', 3, [0.5, 0.94]],
  ['invitation', 4, [0.28, 0.72]],
  ['vows', 5, [0.28, 0.72]],
  ['celebrations', 6, [0.28, 0.72]],
  ['saveTheDate', 7, [0.22, 0.66]],
  ['venue', 8, [0.25, 0.69]],
  ['closing', 9, [0.44, 0.88]],
];

for (const d of [`${CACHE}/panels`, OUT_BG, OUT_SP]) mkdirSync(d, { recursive: true });

async function panelSource(n) {
  const up = `${CACHE}/up/p${n}.png`;
  if (existsSync(up)) return sharp(up).toBuffer();
  const [x0, x1] = COLS[(n - 1) % 3];
  const [y0, y1] = ROWS[Math.floor((n - 1) / 3)];
  const inset = 2; // avoid white gutter bleed
  const crop = await sharp(BOARD)
    .extract({
      left: x0 + inset,
      top: y0 + inset,
      width: x1 - x0 - 2 * inset,
      height: y1 - y0 - 2 * inset,
    })
    .toBuffer();
  const meta = await sharp(crop).metadata();
  console.warn(`  p${n}: no upscaled cache, using Lanczos`);
  return sharp(crop)
    .resize(meta.width * 4, null, { kernel: 'lanczos3' })
    .toBuffer();
}

// Gentle finishing: tiny sharpen to counter upscale softness.
const finish = (img) => img.sharpen({ sigma: 0.7, m1: 0.6, m2: 1.2 });

async function writePlates(id, rgb, crop, manifest) {
  const land = `assets/backgrounds/${id}-land.webp`;
  const port = `assets/backgrounds/${id}-port.webp`;
  await finish(toSharp(rgb)).webp(WEBP).toFile(`public/${land}`);
  const L = Math.round(crop[0] * rgb.w);
  const W = Math.round(crop[1] * rgb.w) - L;
  await finish(toSharp(rgb).extract({ left: L, top: 0, width: W, height: rgb.h }))
    .webp(WEBP)
    .toFile(`public/${port}`);
  manifest.scenes[id] = { w: rgb.w, h: rgb.h, land, port, crop: [L / rgb.w, (L + W) / rgb.w] };
}

async function writeSprite(name, rgba, manifest, extra = {}) {
  const file = `assets/sprites/${name}.webp`;
  await toSharp(rgba).webp(WEBP_ALPHA).toFile(`public/${file}`);
  manifest.sprites[name] = { src: file, w: rgba.w, h: rgba.h, ...extra };
}

async function doorLeaves(rgb, manifest) {
  const svg = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${rgb.w}" height="${rgb.h}" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="${DOOR_PATH}" fill="#fff"/></svg>`,
  );
  const mask = await sharp(svg).resize(rgb.w, rgb.h).extractChannel('alpha').raw().toBuffer();
  for (const [name, box] of [
    ['doorLeft', DOOR_LEFT],
    ['doorRight', DOOR_RIGHT],
  ]) {
    const { L, T, W, H } = pxBox(rgb, [box[0], box[1], box[2], box[3]]);
    const out = Buffer.alloc(W * H * 4);
    for (let y = 0; y < H; y += 1) {
      for (let x = 0; x < W; x += 1) {
        const o = ((T + y) * rgb.w + L + x) * 3;
        const i = (y * W + x) * 4;
        out[i] = rgb.data[o];
        out[i + 1] = rgb.data[o + 1];
        out[i + 2] = rgb.data[o + 2];
        out[i + 3] = mask[(T + y) * rgb.w + L + x];
      }
    }
    await writeSprite(name, { data: out, w: W, h: H, c: 4 }, manifest, { box });
  }
}

async function main() {
  const manifest = { generatedBy: 'npm run art', scenes: {}, sprites: {} };
  for (const [id, n, crop] of SCENES) {
    console.log(`scene ${id} (panel ${n})`);
    let rgb = await raw(await panelSource(n), 3);

    if (id === 'doors') await doorLeaves(rgb, manifest);

    if (id === 'closing') {
      for (const bell of BELLS) {
        const { sprite, plate } = liftFromSky(rgb, bell.box, bell.pivotX);
        rgb = plate;
        await writeSprite(bell.id, sprite, manifest, { box: bell.box, pivotX: bell.pivotX });
      }
    }

    if (id === 'invitation') {
      for (const [name, box] of Object.entries(CARD_PIECES)) {
        await writeSprite(name, featherCrop(rgb, box, 0.16), manifest, { box });
      }
    }

    await writePlates(id, rgb, crop, manifest);

    if (id === 'approach') {
      await toSharp(rgb)
        .resize(1200, 630, { fit: 'cover', position: 'centre' })
        .jpeg({ quality: 84, mozjpeg: true })
        .toFile('public/og-image.jpg');
    }
  }
  writeFileSync('src/config/assets.generated.json', JSON.stringify(manifest, null, 2) + '\n');
  console.log('wrote src/config/assets.generated.json');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
