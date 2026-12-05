// Builds review sheets of every background (both orientations) and every sprite.
// Run: node scripts/contact-sheet.mjs  → screenshots/contact-backgrounds.jpg, contact-sprites.jpg
import { readFileSync } from 'node:fs';
import sharp from 'sharp';

const m = JSON.parse(readFileSync('src/config/assets.generated.json', 'utf8'));
const tile = async (file, w, h, bg) =>
  sharp(`public/${file}`)
    .resize(w, h, { fit: 'contain', background: bg })
    .flatten({ background: bg })
    .toBuffer();

async function sheet(items, cols, w, h, out, bg) {
  const rows = Math.ceil(items.length / cols);
  const comps = await Promise.all(
    items.map(async (f, i) => ({
      input: await tile(f, w, h, bg),
      left: (i % cols) * (w + 8),
      top: Math.floor(i / cols) * (h + 8),
    })),
  );
  await sharp({
    create: { width: cols * (w + 8), height: rows * (h + 8), channels: 3, background: '#222' },
  })
    .composite(comps)
    .jpeg({ quality: 80 })
    .toFile(out);
  console.log('wrote', out);
}

const scenes = Object.values(m.scenes);
await sheet(
  scenes.flatMap((s) => [s.land, s.port]),
  6,
  420,
  300,
  'screenshots/contact-backgrounds.jpg',
  '#222',
);
await sheet(
  Object.values(m.sprites).map((s) => s.src),
  5,
  260,
  300,
  'screenshots/contact-sprites.jpg',
  '#3a6',
);
