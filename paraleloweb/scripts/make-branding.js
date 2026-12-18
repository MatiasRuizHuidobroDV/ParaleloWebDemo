// Builds the WebP images for the branding case pages (src/branding.ts).
// Usage:
//   python scripts/render-manuals.py <pages-dir>     (PDF manual pages -> PNG)
//   node scripts/make-branding.js <pages-dir>
// Writes public/portfolio/branding/<slug>/<name>.webp (+ <name>-sm.webp thumbs).
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const pagesDir = process.argv[2];
if (!pagesDir) throw new Error('Usage: node scripts/make-branding.js <pages-dir>');

const PUB = path.join(__dirname, '..', 'public', 'portfolio');
const OUT = path.join(PUB, 'branding');

// [source, output name, full width]. Sources wider than 800px also get a 700px thumb.
const JOBS = {
  boxter: [
    ['BOXTER/IMG_6357 (1).JPG', 'post-logo', 1182],
    ['BOXTER/IMG_6361 (1).JPG', 'post-horizontal', 1182],
    ['BOXTER/IMG_6365.JPG', 'post-isotipo-bordo', 1182],
    ['BOXTER/IMG_6366 (1).JPG', 'post-isotipo-naranja', 1182],
    ['BOXTER/IMG_6367 (1).JPG', 'post-isotipo-rosa', 1182],
    ['BOXTER/IMG_6371.JPG', 'feed', 1080],
    ['BOXTER/IMG_6372.JPG', 'placa', 1400],
    ['BOXTER/IMG_6358 (1).PNG', 'logo-blanco', 564],
    ['BOXTER/IMG_6359 (1).PNG', 'logo-rosa', 564],
    ['BOXTER/IMG_6360 (1).PNG', 'logo-negro', 564],
    ['BOXTER/IMG_6362 (1).PNG', 'horizontal-negro', 749],
    ['BOXTER/IMG_6363 (1).PNG', 'horizontal-rosa', 749],
    ['BOXTER/IMG_6364 (1).PNG', 'horizontal-blanco', 749],
    ['BOXTER/IMG_6368 (1).PNG', 'isotipo-blanco', 419],
    ['BOXTER/IMG_6369 (1).PNG', 'isotipo-negro', 419],
    ['BOXTER/IMG_6370 (1).PNG', 'isotipo-rosa', 419],
  ],
  'modo-zen': [
    ['MODO ZEN/bolsa mokup.png', 'bolsa', 1800],
    ['MODO ZEN/cartel modo zen.jpg', 'cartel', 2000],
    ['MODO ZEN/etiquetas.jpg', 'etiquetas', 2000],
    ['MODO ZEN/etiquetas2.jpg', 'etiquetas-2', 2000],
    ['MODO ZEN/etiquetas3.jpg', 'etiquetas-3', 2000],
    ['MODO ZEN/vela mockup.png', 'vela', 2000],
    ['MODO ZEN/LOGOS/Logo principal.png', 'logo-principal', 900],
    ['MODO ZEN/LOGOS/logo negro sin fondo.png', 'logo-negro', 900],
    ['MODO ZEN/LOGOS/Logo todo blanco.png', 'logo-blanco', 900],
    ['MODO ZEN/LOGOS/Logo2 sin fondo.png', 'logo-2', 900],
    ['MODO ZEN/LOGOS/Logo3 sin fondo.png', 'logo-3', 900],
    ['MODO ZEN/LOGOS/Logo4 sin fondo.png', 'logo-4', 900],
    ['MODO ZEN/LOGOS/Logo5 sin fondo.png', 'logo-5', 900],
    ['MODO ZEN/LOGOS/simbolo solo.png', 'simbolo', 900],
    ['MODO ZEN/LOGOS/Nombre solo 1.png', 'nombre-1', 1189],
    ['MODO ZEN/LOGOS/Nombre solo 2.png', 'nombre-2', 1189],
    ['MODO ZEN/LOGOS/Nombre solo 3.png', 'nombre-3', 1189],
    ...Array.from({ length: 10 }, (_, i) => [`MODO ZEN/LOGOS/logo ${i + 1} con fondo.png`, `sello-${i + 1}`, 900]),
  ],
};

async function write(input, out, width, quality) {
  await sharp(input).rotate().resize({ width, withoutEnlargement: true }).webp({ quality }).toFile(out);
  return Math.round(fs.statSync(out).size / 1024);
}

(async () => {
  for (const [slug, jobs] of Object.entries(JOBS)) {
    const dir = path.join(OUT, slug);
    fs.mkdirSync(dir, { recursive: true });
    // Manual pages rendered from the PDF.
    for (const page of fs.readdirSync(pagesDir).filter((f) => f.startsWith(`${slug}-`))) {
      jobs.push([path.join(pagesDir, page), `manual-${page.slice(slug.length + 1, -4)}`, 1400]);
    }
    for (const [src, name, width] of jobs) {
      const input = path.isAbsolute(src) ? src : path.join(PUB, src);
      const kb = await write(input, path.join(dir, `${name}.webp`), width, 82);
      // Small sources are already thumb-sized.
      const sm = width > 800 ? await write(input, path.join(dir, `${name}-sm.webp`), 700, 75) : null;
      console.log(`${slug}/${name}  ${kb} KB${sm ? `  (thumb ${sm} KB)` : ''}`);
    }
  }
})();
