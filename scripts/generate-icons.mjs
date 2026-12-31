import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import sharp from 'sharp';

const require = createRequire(import.meta.url);
const opentype = require('opentype.js');

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const assetsDir = path.join(root, 'assets');
fs.mkdirSync(assetsDir, { recursive: true });

/* ------------------------------------------------------------------ */
/*  Tipografía de marca (Cinzel Decorative) para el "20" del escudo    */
/* ------------------------------------------------------------------ */

function loadFont(relativePath) {
  const buffer = fs.readFileSync(path.resolve(root, relativePath));
  return opentype.parse(
    buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength),
  );
}

const numberFont = loadFont(
  'node_modules/@expo-google-fonts/cinzel-decorative/700Bold/CinzelDecorative_700Bold.ttf',
);

/** Devuelve el trazado SVG de un texto centrado exactamente en (cx, cy). */
function centeredTextPath(font, text, cx, cy, fontSize) {
  const probe = font.getPath(text, 0, 0, fontSize);
  const box = probe.getBoundingBox();
  const x = cx - (box.x1 + box.x2) / 2;
  const y = cy - (box.y1 + box.y2) / 2;
  return font.getPath(text, x, y, fontSize).toPathData(2);
}

/* ------------------------------------------------------------------ */
/*  Piezas compartidas                                                 */
/* ------------------------------------------------------------------ */

const SHIELD_PATH =
  'M50 2 C62 7 74 9 89 10 L91 53 C91 75 73 92 50 104 C27 92 9 75 9 53 L11 10 C26 9 38 7 50 2 Z';
const INNER_SHIELD_PATH =
  'M50 10 C60 14 70 16 84 17 L86 53 C86 71 71 86 50 96 C29 86 14 71 14 53 L16 17 C30 16 40 14 50 10 Z';
const NUMBER_20 = centeredTextPath(numberFont, '20', 50, 56.5, 45);

function bricksSvg({ width, height, rowHeight, pool, seed }) {
  let state = seed;
  const random = () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };

  const rects = [];
  let row = 0;
  for (let y = -rowHeight * 0.35; y < height + rowHeight * 0.2; y += rowHeight) {
    let x = row % 2 === 0 ? -rowHeight * 0.7 : -rowHeight * 1.5;
    while (x < width + rowHeight) {
      const w = pool[Math.floor(random() * pool.length)];
      const light = row % 3 === 0;
      rects.push(
        `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(w - rowHeight * 0.07).toFixed(1)}" height="${(rowHeight * 0.93).toFixed(1)}" rx="${(rowHeight * 0.04).toFixed(1)}" fill="${light ? '#DCE5D8' : '#95A48F'}" fill-opacity="${light ? 0.035 : 0.018}" stroke="#C9D6C2" stroke-opacity="0.055" stroke-width="${Math.max(1, rowHeight * 0.018).toFixed(1)}"/>`,
      );
      x += w;
    }
    row += 1;
  }
  return rects.join('\n');
}

function crestDefs(prefix) {
  return `
    <linearGradient id="${prefix}-rim" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FFF0BF"/>
      <stop offset="0.26" stop-color="#E1B766"/>
      <stop offset="0.58" stop-color="#996A32"/>
      <stop offset="0.82" stop-color="#E3BA70"/>
      <stop offset="1" stop-color="#704A1F"/>
    </linearGradient>
    <linearGradient id="${prefix}-field" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2B452B"/>
      <stop offset="0.5" stop-color="#17271B"/>
      <stop offset="1" stop-color="#0A120C"/>
    </linearGradient>
    <radialGradient id="${prefix}-shine" cx="50%" cy="37%" r="60%">
      <stop offset="0" stop-color="#F2C45E" stop-opacity="0.34"/>
      <stop offset="1" stop-color="#F2C45E" stop-opacity="0"/>
    </radialGradient>
  `;
}

function crestSvg({ prefix, tx, ty, scale }) {
  return `
    <g transform="translate(${tx} ${ty}) scale(${scale})">
      <path d="${SHIELD_PATH}" transform="translate(0 2.6)" fill="#000000" fill-opacity="0.5"/>
      <path d="${SHIELD_PATH}" fill="url(#${prefix}-rim)" stroke="#291809" stroke-width="1.6"/>
      <path d="${INNER_SHIELD_PATH}" fill="url(#${prefix}-field)" stroke="#3F2A12" stroke-width="1.2"/>
      <path d="${INNER_SHIELD_PATH}" fill="url(#${prefix}-shine)"/>
      <path d="${INNER_SHIELD_PATH}" fill="none" stroke="#F0D28E" stroke-opacity="0.55" stroke-width="0.8"/>

      <path d="M50 15.5 L54.6 21 L50 26.5 L45.4 21 Z" fill="#F7E0A4" stroke="#3A240E" stroke-width="1"/>
      <path d="M50 18 L52.2 21 L50 24 L47.8 21 Z" fill="#0E160F" fill-opacity="0.4"/>
      <circle cx="22" cy="37" r="1.4" fill="#EBCB88" fill-opacity="0.75"/>
      <circle cx="78" cy="37" r="1.4" fill="#EBCB88" fill-opacity="0.75"/>

      <path d="${NUMBER_20}" transform="translate(0 2.2)" fill="#000000" fill-opacity="0.58"/>
      <path d="${NUMBER_20}" fill="#F8E4B2"/>
    </g>
  `;
}

function sparkle(cx, cy, size, opacity) {
  return `<path d="M${cx} ${cy - size} L${cx + size * 0.24} ${cy - size * 0.24} L${cx + size} ${cy} L${cx + size * 0.24} ${cy + size * 0.24} L${cx} ${cy + size} L${cx - size * 0.24} ${cy + size * 0.24} L${cx - size} ${cy} L${cx - size * 0.24} ${cy - size * 0.24} Z" fill="#F7DE9E" fill-opacity="${opacity}"/>`;
}

function warmDarkDefs(prefix) {
  return `
    <linearGradient id="${prefix}-bg" x1="0" y1="0" x2="0.85" y2="1">
      <stop offset="0" stop-color="#2B382D"/>
      <stop offset="0.46" stop-color="#141C16"/>
      <stop offset="1" stop-color="#070A08"/>
    </linearGradient>
    <radialGradient id="${prefix}-warm" cx="50%" cy="7%" r="68%">
      <stop offset="0" stop-color="#DB8D3B" stop-opacity="0.42"/>
      <stop offset="0.55" stop-color="#8E5A25" stop-opacity="0.14"/>
      <stop offset="1" stop-color="#8E5A25" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="${prefix}-green" cx="50%" cy="64%" r="65%">
      <stop offset="0" stop-color="#3F6044" stop-opacity="0.32"/>
      <stop offset="1" stop-color="#263D2B" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="${prefix}-vignette" cx="50%" cy="46%" r="76%">
      <stop offset="0.48" stop-color="#020403" stop-opacity="0"/>
      <stop offset="0.82" stop-color="#020403" stop-opacity="0.44"/>
      <stop offset="1" stop-color="#020403" stop-opacity="0.86"/>
    </radialGradient>
    <radialGradient id="${prefix}-halo" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#F2C45E" stop-opacity="0.3"/>
      <stop offset="0.55" stop-color="#C99242" stop-opacity="0.1"/>
      <stop offset="1" stop-color="#C99242" stop-opacity="0"/>
    </radialGradient>
  `;
}

/* ------------------------------------------------------------------ */
/*  Icono principal 1024 × 1024                                        */
/* ------------------------------------------------------------------ */

function iconSvg() {
  const p = 'ico';
  return `
  <svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">
    <defs>
      ${warmDarkDefs(p)}
      ${crestDefs(p)}
    </defs>

    <rect width="1024" height="1024" fill="url(#${p}-bg)"/>
    <rect width="1024" height="1024" fill="url(#${p}-warm)"/>
    <rect width="1024" height="1024" fill="url(#${p}-green)"/>

    ${bricksSvg({
      width: 1024,
      height: 1024,
      rowHeight: 94,
      pool: [196, 142, 174, 226, 154, 204, 136, 214],
      seed: 11,
    })}

    <path d="M138 940 L138 440 C138 268 296 172 512 116 C728 172 886 268 886 440 L886 940" fill="none" stroke="#D8B56B" stroke-opacity="0.16" stroke-width="7"/>
    <path d="M182 940 L182 448 C182 292 324 204 512 150 C700 204 842 292 842 448 L842 940" fill="none" stroke="#D8B56B" stroke-opacity="0.08" stroke-width="4"/>

    <rect width="1024" height="1024" fill="url(#${p}-vignette)"/>

    <circle cx="512" cy="520" r="440" fill="url(#${p}-halo)"/>
    ${crestSvg({ prefix: p, tx: 232, ty: 215, scale: 5.6 })}

    ${sparkle(842, 248, 30, 0.85)}
    ${sparkle(808, 318, 12, 0.6)}
    <circle cx="196" cy="700" r="9" fill="#F3D28C" fill-opacity="0.35"/>
    <circle cx="856" cy="690" r="6" fill="#F3D28C" fill-opacity="0.3"/>
  </svg>`;
}

/* ------------------------------------------------------------------ */
/*  Splash 1024 × 1024 (fondo transparente)                            */
/* ------------------------------------------------------------------ */

function splashSvg() {
  const p = 'spl';
  return `
  <svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">
    <defs>
      ${crestDefs(p)}
      <radialGradient id="${p}-halo" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#E0A24A" stop-opacity="0.26"/>
        <stop offset="0.52" stop-color="#B57C39" stop-opacity="0.08"/>
        <stop offset="1" stop-color="#B57C39" stop-opacity="0"/>
      </radialGradient>
    </defs>

    <circle cx="512" cy="512" r="470" fill="url(#${p}-halo)"/>
    <circle cx="512" cy="512" r="438" fill="none" stroke="#D8B56B" stroke-opacity="0.26" stroke-width="5"/>
    <circle cx="512" cy="512" r="404" fill="none" stroke="#D8B56B" stroke-opacity="0.12" stroke-width="3" stroke-dasharray="3 19" stroke-linecap="round"/>

    <path d="M512 58 L526 82 L512 76 L498 82 Z" fill="#E7BF6A" fill-opacity="0.65"/>
    <path d="M512 78 L526 102 L512 96 L498 102 Z" fill="#E7BF6A" fill-opacity="0.4"/>
    ${sparkle(826, 314, 24, 0.75)}
    ${sparkle(202, 700, 16, 0.5)}

    ${crestSvg({ prefix: p, tx: 262, ty: 247, scale: 5 })}
  </svg>`;
}

/* ------------------------------------------------------------------ */
/*  Icono adaptativo de Android (frente 512, fondo 512, mono 432)      */
/* ------------------------------------------------------------------ */

function adaptiveForegroundSvg() {
  const p = 'afg';
  return `
  <svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
    <defs>${crestDefs(p)}</defs>
    ${crestSvg({ prefix: p, tx: 128.5, ty: 124, scale: 2.55 })}
  </svg>`;
}

function adaptiveBackgroundSvg() {
  const p = 'abg';
  return `
  <svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
    <defs>${warmDarkDefs(p)}</defs>
    <rect width="512" height="512" fill="url(#${p}-bg)"/>
    <rect width="512" height="512" fill="url(#${p}-warm)"/>
    <rect width="512" height="512" fill="url(#${p}-green)"/>
    ${bricksSvg({
      width: 512,
      height: 512,
      rowHeight: 52,
      pool: [108, 80, 98, 126, 86, 112, 74, 120],
      seed: 5,
    })}
    <path d="M52 512 L52 240 C52 144 130 92 256 58 C382 92 460 144 460 240 L460 512" fill="none" stroke="#D8B56B" stroke-opacity="0.17" stroke-width="4"/>
    <path d="M78 512 L78 246 C78 160 148 112 256 80 C364 112 434 160 434 246 L434 512" fill="none" stroke="#D8B56B" stroke-opacity="0.08" stroke-width="2.5"/>
    <rect width="512" height="512" fill="url(#${p}-vignette)"/>
  </svg>`;
}

function monochromeSvg() {
  const p = 'mono';
  return `
  <svg xmlns="http://www.w3.org/2000/svg" width="432" height="432" viewBox="0 0 432 432">
    <defs>
      <mask id="${p}-cut">
        <rect width="432" height="432" fill="#000000"/>
        <g transform="translate(106 103) scale(2.2)">
          <path d="${SHIELD_PATH}" fill="#FFFFFF"/>
          <path d="${INNER_SHIELD_PATH}" fill="#000000"/>
          <path d="${NUMBER_20}" fill="#FFFFFF"/>
        </g>
      </mask>
    </defs>
    <rect width="432" height="432" fill="#FFFFFF" mask="url(#${p}-cut)"/>
  </svg>`;
}

/* ------------------------------------------------------------------ */
/*  Favicon 64 × 64                                                    */
/* ------------------------------------------------------------------ */

function faviconSvg() {
  const p = 'fav';
  return `
  <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
    <defs>
      <linearGradient id="${p}-bg" x1="0" y1="0" x2="0.8" y2="1">
        <stop offset="0" stop-color="#2C3A2E"/>
        <stop offset="0.55" stop-color="#131B15"/>
        <stop offset="1" stop-color="#070A08"/>
      </linearGradient>
      ${crestDefs(p)}
    </defs>
    <rect width="64" height="64" rx="14" fill="url(#${p}-bg)"/>
    <circle cx="32" cy="33" r="29" fill="none" stroke="#D8B56B" stroke-opacity="0.2" stroke-width="1.5"/>
    <g transform="translate(7 5.5) scale(0.5)">
      <path d="${SHIELD_PATH}" transform="translate(0 2.6)" fill="#000000" fill-opacity="0.5"/>
      <path d="${SHIELD_PATH}" fill="url(#${p}-rim)" stroke="#291809" stroke-width="1.8"/>
      <path d="${INNER_SHIELD_PATH}" fill="url(#${p}-field)" stroke="#3F2A12" stroke-width="1.4"/>
      <path d="${INNER_SHIELD_PATH}" fill="url(#${p}-shine)"/>
      <path d="${NUMBER_20}" fill="#F8E4B2"/>
    </g>
  </svg>`;
}

/* ------------------------------------------------------------------ */

const targets = [
  ['icon.png', iconSvg(), 1024],
  ['splash-icon.png', splashSvg(), 1024],
  ['android-icon-foreground.png', adaptiveForegroundSvg(), 512],
  ['android-icon-background.png', adaptiveBackgroundSvg(), 512],
  ['android-icon-monochrome.png', monochromeSvg(), 432],
  ['favicon.png', faviconSvg(), 64],
];

for (const [file, svg, size] of targets) {
  await sharp(Buffer.from(svg))
    .resize(size, size)
    .png()
    .toFile(path.join(assetsDir, file));
  console.log(`Icono generado: assets/${file}`);
}
