# Design study & build prompt

## Step 1 — Design study (from the 9-panel reference board)

Part A was left blank, so everything below is derived from the design. The design is
creative direction only: no frame, logo or text from it is copied, and every real
detail in the site is a `[Bracketed Placeholder]` in `src/config/weddingConfig.js`.

### Storyboard (reading order, left→right, top→bottom)

| #   | Panel shows                                                                                                                   | Implied transition                  |
| --- | ----------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| 1   | Marble arch framing a lantern-lined rose carpet leading to a domed white palace at sunset; bougainvillea spills from the arch | Slow push-in down the carpet        |
| 2   | Monumental carved wooden doors with gilded elephant panels in a marble arch, brass lamps either side                          | Doors swing open into light         |
| 3   | Open marble pavilion (chhatri) with cushions and lanterns, looking across a lake to a hilltop fort                            | Lateral drift / parallax            |
| 4   | Parchment card with a scalloped Mughal arch frame, hanging-lamp emblem, elephants in the lower corners                        | Card reveal; text written on it     |
| 5   | Wedding mandap on a lake terrace: ivory drapes, rose & jasmine garlands, sacred fire, brass lamp stands                       | Curtains part                       |
| 6   | Palace courtyard at blue-pink dusk: reflecting pool, fountain, floating diyas, lit arcades                                    | Glide in; lamps flicker             |
| 7   | Bride & groom seen from behind (safa + sherwani, red lehenga, jasmine braid) gazing at a lake palace                          | Gentle zoom; "save the date" moment |
| 8   | Island lake palace seen from a jharokha balcony with cushions and lanterns                                                    | Pull back / settle                  |
| 9   | Scalloped arch with hanging brass bells, peacock on the balustrade, sun setting behind hills                                  | Bells swing; closing                |

### Palette

| Name               | Hex       | Use                       |
| ------------------ | --------- | ------------------------- |
| Dusk Rose          | `#F3B6B8` | sky, highlights           |
| Coral Sunset       | `#EE8F7D` | horizon glow              |
| Bougainvillea      | `#C8246B` | flowers, accents          |
| Royal Maroon       | `#6E1A2D` | text on light, textiles   |
| Antique Gold       | `#C9973F` | ornaments, lines, buttons |
| Marble Ivory       | `#F7EBDD` | architecture, card        |
| Lake Mauve         | `#8E7FA6` | water, distant hills      |
| Lamp Amber (light) | `#FFC877` | lamp glows                |

**Lighting:** golden hour turning to dusk — pink/coral sky, warm amber lamp light, cool mauve water.
**Art style:** painterly photo-realism (golden-hour digital painting). Per the couple's instruction, their own
panels are used as the artwork, so the style is consistent by construction.

### Cultural identity

- **Architecture:** Rajasthani/Mewar palace — white domes, chhatris, cusped (scalloped) arches, jharokha
  balconies, jaali lattice balustrades, carved marble pillars, hilltop fort, island lake palace.
- **Motifs & objects:** caparisoned elephants, peacock, hanging brass bells, brass diya stands, Moroccan-style
  lanterns, carved wooden doors with brass studs, sacred fire (havan kund), torans/garlands.
- **Flora:** magenta bougainvillea (dominant), rose petals, marigold & jasmine garlands, palms.
- **Textiles/clothing:** ivory brocade sherwani with safa turban, red-and-gold lehenga, jasmine gajra, silk cushions.

### Typography (self-hosted via @fontsource)

- Script for names: **Great Vibes**
- Serif for body: **Cormorant Garamond** (400/500/600, italic)
- Caps for labels: **Cinzel** (400/600)

### Layout notes & phone-portrait problems

- Panels are 16:9 with the subject centred and frames (arches, pillars) on the edges. On a 390×844 phone
  a centre-crop would cut the pillars, the couple (left third) and the peacock (right edge) →
  every background is drawn **twice** (2400×1500 and 1200×2100) and edge sprites anchor to screen edges.
- Card panel (4) is landscape with elephants in the corners → in portrait the arch becomes tall and the
  elephants move to the bottom edge, smaller.
- Text sits in the sky band (top 35%) on landscape scenes; on portrait it moves to a soft vignette panel
  in the upper-middle so it never sits on busy detail.

## Step 2 — The completed build prompt

```
PROJECT: Premium animated digital wedding invitation — "Dusk at the Lake Palace" (Rajasthani royal wedding)

1. CREATIVE DIRECTION
Theme: a royal Rajasthani lake-palace wedding unfolding over one golden-hour-to-dusk evening.
Visual identity: Mewar palace architecture (white domes, chhatris, cusped arches, jharokhas, jaali
balustrades, carved marble pillars, hilltop fort, island lake palace); caparisoned elephants, peacock,
hanging brass bells, brass diya stands, lanterns, carved wooden doors, sacred fire, garlands;
magenta bougainvillea, rose petals, marigold & jasmine; ivory sherwani + safa, red-gold lehenga, silk cushions.
Palette: Dusk Rose #F3B6B8, Coral Sunset #EE8F7D, Bougainvillea #C8246B, Royal Maroon #6E1A2D,
Antique Gold #C9973F, Marble Ivory #F7EBDD, Lake Mauve #8E7FA6 (+ Lamp Amber #FFC877 for glows).
Lighting: golden hour into dusk; warm lamp glows against a cooling pink-mauve sky.
Art style: painterly photo-real golden-hour illustration — the couple's own nine panels, consistent across every scene.
Typography: script Great Vibes for names, serif Cormorant Garamond for body, caps Cinzel for labels. All self-hosted.
Mood: an expensive, professionally produced invitation film. Elegant and calm, never busy.

2. SCENE SEQUENCE (one continuous experience, cross-faded)
Scene 1 — The Approach: lantern-lit rose carpet to a domed palace, marble arch + bougainvillea framing
  | motion: slow push-in, pointer parallax on arch | text: occasion label, "[Bride] & [Groom]", tagline
Scene 2 — The Grand Doors: carved elephant doors in a marble arch, brass lamps | motion: doors swing open
  into warm light (signature reveal) | text: welcome line
Scene 3 — Lakeside Blessing: chhatri pavilion over the lake, hilltop fort | motion: lateral drift, lantern
  flicker | text: blessing line + families line
Scene 4 — The Invitation: parchment arch card, hanging-lamp emblem draws itself, elephants walk in
  | motion: card settle, pen-sweep calligraphy | text: invitation line, bride & groom full names, parents
Scene 5 — The Sacred Vows: lakeside mandap with fire | motion: ivory curtains part, fire flickers
  | text: main ceremony card (name, date, muhurtham, venue)
Scene 6 — The Celebrations: courtyard reflecting pool with floating diyas | motion: glide, diya flicker
  | text: one card per event (all events)
Scene 7 — Save the Date: couple from behind on a balcony facing the lake palace | motion: slow zoom
  | text: "Save the Date", big date, city
Scene 8 — The Venue: island lake palace from a jharokha with cushions & lanterns | motion: pull-back
  | text: venue, address, city (+ map button only if a valid https link is set)
Scene 9 — With Love: cusped arch, swinging bells, peacock, sun behind hills | motion: bells swing,
  sun glow | text: thank-you, names, Replay (+ Map if set)

3. ANIMATION
Slow cinematic zooms on every background, layered foreground/midground/background parallax
(pointer-driven on desktop), doors opening (scene 2) and curtains parting (scene 5) as signature reveals,
falling bougainvillea/rose petals drawn in CSS, word-by-word text reveals, calligraphy "written"
with a pen-sweep clip reveal, line-art emblems that draw themselves, gently swinging bells and lanterns,
flickering lamp glows. Respect prefers-reduced-motion. No flicker between scenes.

4. ARTWORK
- Higgsfield balance checked: 0 credits. The couple then asked to use their own design board as the art,
  so the nine panels are cut from art-src/source/design-board.webp, upscaled 4× with an EDSR super-resolution
  model (art-src/upscale.py) and processed by `npm run art` (sharp) into WebP plates.
- Every background has a LANDSCAPE plate (≈2160×1200, the full panel) and a separately cropped PORTRAIT plate
  (≈950×1200) framed on each scene's subject; on phones the camera drifts across it.
- Moving foreground pieces are cut from the same art as transparent sprites: the two carved door leaves
  (swing open in 3D), four brass bells (lifted off the sky, sky repainted behind them, then swung), and card
  corner pieces (flowers, elephants) used on phones. Curtains, petals, lamp glows, light rays and line-art
  ornaments are drawn in CSS/SVG.
- No text baked into images. Assets in public/assets/{backgrounds,sprites}. No background repeats.

5. FUNCTIONALITY
Loading screen with real progress (preload + decode images for the current orientation) → "Open Invitation"
→ automatic scene progression with per-scene timing from config. HUD: clickable progress bar, prev/next,
pause/resume, music on/off, replay. Keyboard: ← → navigate, Space pauses, M toggles music.
Music starts only after the tap: built-in Web Audio ambience in a Rajasthani style (tanpura drone +
santoor-like plucks in a Yaman-flavoured scale, soft reverb). Pauses when the tab is hidden.
Mobile-first, tested at 390×844 and 1440×900. Error boundary, 404 page, OG image, favicon, noindex robots.txt.

6. TECHNOLOGY
React + Vite + JavaScript, Framer Motion, CSS animations, lucide-react, @fontsource fonts.
src/scenes (one per scene), shared components (Plate, Parallax/Layer, Sprite, Petals, RevealText,
ornaments, Controls, Intro), hooks (useTimeline, usePreloader, useMusic, useOrientation).
Files ≤ 300 lines. ESLint + Prettier. GitHub Actions CI (lint, build, audit).

7. EDITABLE CONFIG — src/config/weddingConfig.js
All names, parents, events, dates, times, venues, map link, messages, music and per-scene timings,
with plain-English comments. Values given: none (Part A blank). Everything uses [Bracketed Placeholders].
All text renders as plain text.

8. SECURITY & QUALITY
Static site, no secrets. Map links pass an https-only check and use rel="noopener noreferrer".
CSP + HSTS + nosniff + frame-ancestors + referrer-policy in vercel.json AND public/_headers, also applied
to `vite preview`. npm audit 0 high. No RSVP/email requested → no server function.

9. PROCESS
Plan → scaffold → draw assets + contact sheets → build scenes → Playwright screenshots desktop + phone,
fix issues → test auto-advance, pause, keyboard, music, replay → lint, secret scan, XSS grep, npm audit →
commit & push → private preview link + screenshot sheet → plain-English report.
```
