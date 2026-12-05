/*
 * Positions measured on the artwork, in percent of each panel's width/height.
 * Shared by the art pipeline (art-src/render.mjs) and the scenes, so cut-outs line up exactly.
 */

// Outline of the carved door opening in the "Grand Doors" panel (viewBox 0 0 100 100).
export const DOOR_PATH =
  'M22 100 L22 42 C22 33 23 26 25.5 22 C27 19 30 18 32.5 15.5 C35 11.5 39 9 44.5 5.5 ' +
  'C46.5 4 48.5 2.8 50 2 C51.5 2.8 53.5 4 55.5 5.5 C61 9 65 11.5 67.5 15.5 ' +
  'C70 18 73 19 74.5 22 C77 26 78 33 78 42 L78 100 Z';
export const DOOR_LEFT = [21.5, 0, 50, 100]; // x0, y0, x1, y1
export const DOOR_RIGHT = [50, 0, 78.5, 100];

// Hanging bells in the "With Love" panel: box [x0, y0, x1, y1] where the bell hangs over sky,
// and the pivot (chain x) at the top of the box.
export const BELLS = [
  { id: 'bell1', box: [17, 34, 22.8, 55.5], pivotX: 20 },
  { id: 'bell2', box: [24, 24.8, 30.2, 46], pivotX: 26.5 },
  { id: 'bell3', box: [72.3, 25.6, 79.8, 45], pivotX: 76 },
  { id: 'bell4', box: [79.8, 33.8, 86.3, 55.5], pivotX: 83 },
];

// Pieces of the invitation card re-used as corner decorations on phones.
export const CARD_PIECES = {
  elephantLeft: [2, 68, 24, 97.5],
  elephantRight: [76, 68, 98, 97.5],
  flowersLeft: [0, 0, 14, 40],
  flowersRight: [86, 0, 100, 44],
};
