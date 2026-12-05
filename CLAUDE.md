# Project rules: Royal wedding invitation (React + Vite static site, no backend)

Follow the production-web-builder standards. The owner is not a programmer: you are responsible for security and quality by default.

## What this is

A static, animated wedding invitation. All personal details live in `src/config/weddingConfig.js`
(plain-text placeholders in [brackets] until the owner fills them in). Never invent real names, dates or venues.

## Security (never break)

- Static site, no secrets anywhere. If RSVP/email is ever added, use a rate-limited serverless function with
  server-side validation; keys only in the host's env vars.
- All config text renders as plain text — never `dangerouslySetInnerHTML`, `innerHTML`, `eval`.
- External links only through `safeHttpsUrl()` and with `rel="noopener noreferrer"`.
- Security headers live in `security-headers.js`; run `node scripts/gen-headers.mjs` after changing them
  (writes `vercel.json` and `public/_headers`; `vite preview` uses the same object).
- `npm run check` (lint, secret scan, XSS grep, header drift) and `npm audit --omit=dev` must stay clean.

## Code

- One component per scene in `src/scenes`; shared pieces in `src/components`; hooks in `src/hooks`. Files ≤ 300 lines.
- Artwork comes from the owner's design board `art-src/source/design-board.webp` via `npm run art`
  (optional 4× AI upscale: `art-src/upscale.py`). Never bake text into images.
- Overlay positions measured on the art live in `src/config/artGeometry.js` (shared by art pipeline and scenes).
- New npm package? Ask first; verify it is real and popular.

## Workflow

- After visual changes: `npm run build`, `npx vite preview --port 4173`, then `npm run shots`
  and `node scripts/shot-sheet.mjs`; review desktop AND phone sheets. Then `npm run test:e2e`.
- Smallest change that solves the task. Explain changes in plain English.
