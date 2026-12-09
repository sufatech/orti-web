// Regenerates the site's raster brand assets from the A2 logo.
//   node scripts/brand-assets.mjs
// Uses sharp (librsvg), installed with next. The geometry mirrors
// src/components/ui/Logo.tsx; change both together.
import sharp from "sharp";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const PURPLE = "#630ED4";
const CREAM = "#FFF3DF";

const mark = (color) =>
  `<path d="M711.9,519.0 A200,200 0 1 1 505.0,312.1" fill="none" stroke="${color}" stroke-width="100" stroke-linecap="round"/>` +
  `<circle cx="653.4" cy="370.6" r="58" fill="${color}"/>`;

const wordmark = (color) =>
  `<g fill="none" stroke="${color}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round">` +
  `<circle cx="56" cy="106.5" r="18"/><path d="M95,124.5 L95,100 C95,91 103,88 114,88.5"/>` +
  `<path d="M133,73 L133,114 C133,122 143,124.5 152,124"/><line x1="133" y1="88" x2="152" y2="88"/>` +
  `<line x1="175.5" y1="89" x2="175.5" y2="124.5"/></g><circle cx="176" cy="73.5" r="7.3" fill="${color}"/>`;

// rx: corner radius on the 1024 canvas (0 = full bleed, iOS rounds itself).
const icon = (rx) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024">` +
  `<rect width="1024" height="1024" rx="${rx}" fill="${PURPLE}"/>${mark(CREAM)}</svg>`;

// Open Graph: on purple the tile would vanish, so the cream mark is drawn at
// the wordmark's height (glyph box y 16..80) in front of the cream wordmark.
const og =
  `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">` +
  `<rect width="1200" height="630" fill="${PURPLE}"/>` +
  `<g transform="translate(600 315) scale(3.2) translate(-152.5 -48)">` +
  `<g transform="translate(-3.54 -17.54) scale(0.128)">${mark(CREAM)}</g>` +
  `<g transform="translate(92,-50)">${wordmark(CREAM)}</g></g></svg>`;

const out = [
  ["src/app/icon.png", icon(232), 192, 192],
  ["src/app/apple-icon.png", icon(0), 180, 180],
  ["public/app_icon.png", icon(0), 1024, 1024],
  ["src/app/opengraph-image.png", og, 1200, 630],
];
for (const [file, svg, w, h] of out) {
  await sharp(Buffer.from(svg), { density: 300 })
    .resize(w, h)
    .png({ compressionLevel: 9 })
    .toFile(root + file);
  console.log("wrote", file);
}
