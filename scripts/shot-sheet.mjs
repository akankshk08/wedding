// Combines screenshots/tmp/*.png into review sheets: screenshots/desktop-sheet.jpg & phone-sheet.jpg
import { readdirSync } from 'node:fs';
import sharp from 'sharp';

async function sheet(prefix, cols, w, out) {
  const files = readdirSync('screenshots/tmp')
    .filter((f) => f.startsWith(prefix))
    .sort();
  if (!files.length) return;
  const first = await sharp(`screenshots/tmp/${files[0]}`).metadata();
  const h = Math.round((w * first.height) / first.width);
  const rows = Math.ceil(files.length / cols);
  const comps = await Promise.all(
    files.map(async (f, i) => ({
      input: await sharp(`screenshots/tmp/${f}`).resize(w, h).toBuffer(),
      left: 10 + (i % cols) * (w + 10),
      top: 10 + Math.floor(i / cols) * (h + 10),
    })),
  );
  await sharp({
    create: {
      width: 10 + cols * (w + 10),
      height: 10 + rows * (h + 10),
      channels: 3,
      background: '#1b0a10',
    },
  })
    .composite(comps)
    .jpeg({ quality: 82 })
    .toFile(out);
  console.log('wrote', out);
}
await sheet('desktop', 3, 640, 'screenshots/desktop-sheet.jpg');
await sheet('phone', 5, 300, 'screenshots/phone-sheet.jpg');
