# Royal Lake-Palace Wedding Invitation

An animated, mobile-first digital wedding invitation: nine cinematic scenes built from the couple's own
Rajasthani palace artwork, with doors that swing open, curtains that part, swinging bells, falling petals,
pen-written names and gentle built-in music.

- Design study and the full build prompt: [`docs/BUILD_PROMPT.md`](docs/BUILD_PROMPT.md)
- All names, dates, venues and messages: **`src/config/weddingConfig.js`** (the only file you need to edit)

## Scenes

1. The Approach: names over the lantern-lit palace path
2. The Grand Doors: carved doors swing open into light
3. Lakeside Blessing: the blessing line
4. The Invitation: families, the invitation line, full names written in calligraphy, parents
5. The Sacred Vows: curtains part on the mandap; the main ceremony
6. The Celebrations: one card per other event (Mehendi, Sangeet, Reception…)
7. Save the Date: the couple at the lake palace
8. The Venue: venue, address and an optional map button
9. With Love: thank-you, names, Replay

Controls: progress bar (tap any scene), ◀ ▶, pause, music, replay. Keyboard: ← → navigate, Space pause, M music, R replay.

## Editing your details

1. Open `src/config/weddingConfig.js`.
2. Replace every `[Bracketed]` value. Keep the quote marks.
3. For a map button, paste a link that starts with `https://` into `venue.mapUrl`.
4. Music: `'ambience'` (built in), `'file'` (put `music.mp3` in `public/assets/audio/`) or `'none'`.
5. Save, commit and push. Vercel or Netlify rebuilds automatically.

## Commands

```bash
npm ci                 # install exact dependency versions
npm run dev            # local development
npm run build          # production build into dist/
npm run preview        # serve dist/ with the production security headers
npm run check          # lint + secret scan + XSS grep + header drift check
npm run test:e2e       # browser checks (needs `npm run preview -- --port 4173` running)
npm run shots          # screenshot every scene on desktop and phone (preview running)
npm run art            # rebuild the artwork from art-src/source/design-board.webp
```

## Deploying

- **Vercel:** import the repo. Framework preset "Vite"; build `npm run build`; output `dist`. Headers come from `vercel.json`.
- **Netlify / Cloudflare Pages:** build `npm run build`, publish `dist`. Headers come from `public/_headers`.
- The site is `noindex` (robots.txt, meta tag and `X-Robots-Tag`), so it stays out of search engines.
- After deploying, change `og:image` in `index.html` to the full URL (e.g. `https://your-site.vercel.app/og-image.jpg`)
  so link previews in WhatsApp and iMessage show the picture.

## Security

A static site with no backend, no secrets and no tracking. Strict Content-Security-Policy, HSTS, nosniff,
frame-ancestors 'none' and a strict referrer policy are set on every host and in `vite preview`. All text is
rendered as plain text, and the map link must be https.
