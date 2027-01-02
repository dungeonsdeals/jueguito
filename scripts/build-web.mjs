/**
 * Exporta la app a HTML estático listo para hostear (GitHub Pages, Netlify…)
 * y lo prepara como PWA para poder generar la APK con PWABuilder/Bubblewrap.
 *
 * Uso: npm run build:web   →  genera la carpeta `docs/`
 *
 * Pasos del script:
 *  1. `expo export --platform web`
 *  2. Iconos PWA (192, 512, maskable 512 y apple-touch 180) con sharp
 *  3. Copia manifest.json y sw.js de `public/`
 *  4. Reescribe las rutas absolutas (/assets, /_expo) a relativas para que
 *     funcione también en subcarpeta (p. ej. usuario.github.io/jueguito/)
 *  5. Inyecta en index.html el manifest, los iconos y el registro del service worker
 *  6. Escribe `.nojekyll` para que GitHub Pages sirva también la carpeta `_expo`
 */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'docs');
const isWindows = process.platform === 'win32';

function log(message) {
  console.log(`\x1b[36m[build:web]\x1b[0m ${message}`);
}

// 1. Export estático con Expo -----------------------------------------------
log('Exportando la app con expo export --platform web…');
const exported = spawnSync(
  'npx',
  ['expo', 'export', '--platform', 'web', '--output-dir', 'docs'],
  { cwd: root, stdio: 'inherit', shell: isWindows },
);
if (exported.status !== 0) {
  console.error('Fallo el export de Expo.');
  process.exit(exported.status ?? 1);
}

// 2. Iconos PWA desde assets/icon.png ---------------------------------------
const iconsDir = path.join(outDir, 'icons');
fs.mkdirSync(iconsDir, { recursive: true });
const sourceIcon = path.join(root, 'assets', 'icon.png');

await sharp(sourceIcon)
  .resize(192, 192)
  .png()
  .toFile(path.join(iconsDir, 'icon-192.png'));
await sharp(sourceIcon)
  .resize(512, 512)
  .png()
  .toFile(path.join(iconsDir, 'icon-512.png'));
await sharp(sourceIcon)
  .resize(180, 180)
  .png()
  .toFile(path.join(iconsDir, 'apple-touch-icon.png'));
// Maskable: el contenido debe caber en el 80 % central (zona segura de Android).
await sharp(sourceIcon)
  .resize(410, 410)
  .extend({
    top: 51,
    right: 51,
    bottom: 51,
    left: 51,
    background: { r: 11, g: 15, b: 12, alpha: 1 },
  })
  .png()
  .toFile(path.join(iconsDir, 'icon-maskable-512.png'));
log('Iconos PWA generados (192, 512, maskable y apple-touch).');

// 3. Manifest + service worker ----------------------------------------------
fs.copyFileSync(
  path.join(root, 'public', 'manifest.json'),
  path.join(outDir, 'manifest.json'),
);
fs.copyFileSync(path.join(root, 'public', 'sw.js'), path.join(outDir, 'sw.js'));
// GitHub Pages usa Jekyll, que ignora las carpetas que empiezan por `_`
// (como `_expo`); `.nojekyll` desactiva ese procesado.
fs.writeFileSync(path.join(outDir, '.nojekyll'), '');
log('manifest.json, sw.js y .nojekyll copiados.');

// 4. Rutas absolutas → relativas --------------------------------------------
// Permite hostear en la raíz de un dominio o en una subcarpeta (GitHub Pages).
const htmlPath = path.join(outDir, 'index.html');
let html = fs.readFileSync(htmlPath, 'utf8');
html = html.replace(/(href|src)="\/(?!\/)/g, '$1="./');

function makeAssetPathsRelative(dir) {
  let patched = 0;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      patched += makeAssetPathsRelative(full);
      continue;
    }
    if (!/\.(js|css)$/.test(entry.name)) continue;
    const original = fs.readFileSync(full, 'utf8');
    const updated = original
      .replace(/(["'`])\/assets\//g, '$1./assets/')
      .replace(/url\(\/assets\//g, 'url(./assets/');
    if (updated !== original) {
      fs.writeFileSync(full, updated);
      patched += 1;
    }
  }
  return patched;
}
const patchedAssets = makeAssetPathsRelative(outDir);
log(`Rutas convertidas a relativas (index.html + ${patchedAssets} bundle(s)).`);

// 5. Inyectar manifest, iconos y service worker en index.html -----------------
const headInjection = `  <link rel="manifest" href="./manifest.json" />
  <link rel="apple-touch-icon" href="./icons/apple-touch-icon.png" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
`;
if (!html.includes('rel="manifest"')) {
  html = html.replace('</head>', `${headInjection}</head>`);
}

const swInjection = `  <script>
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', function () {
        navigator.serviceWorker.register('./sw.js').catch(function () {});
      });
    }
  </script>
`;
if (!html.includes('serviceWorker')) {
  html = html.replace('</body>', `${swInjection}</body>`);
}
fs.writeFileSync(htmlPath, html);
log('index.html actualizado (manifest + service worker).');

// 6. Resumen ------------------------------------------------------------------
const files = [];
(function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else files.push(full);
  }
})(outDir);
const totalBytes = files.reduce((sum, file) => sum + fs.statSync(file).size, 0);

console.log(`\n\x1b[32m✔ Listo\x1b[0m: ${files.length} archivos, ${(totalBytes / 1024 / 1024).toFixed(2)} MB en docs/`);
console.log(`
Siguientes pasos:
  1. Sube el repo a GitHub (ya hecho) y activa Pages: Settings → Pages →
     rama main → carpeta /docs → Save.
  2. Tu web quedará en:  https://dungeonsdeals.github.io/jueguito/
  3. Entra en https://www.pwabuilder.com con esa URL → "Package for stores"
     → Android → descargas la APK.
`);
