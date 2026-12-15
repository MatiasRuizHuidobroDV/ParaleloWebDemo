// Generates small WebP thumbnails for portfolio images used in the grid.
// Usage: node scripts/make-thumbs.js   (requires `sharp`, installed with Next.js)
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const srcDir = path.join(__dirname, '..', 'public', 'portfolio', 'Grafico');
const outDir = path.join(__dirname, '..', 'public', 'portfolio', 'thumbs');
fs.mkdirSync(outDir, { recursive: true });

(async () => {
  for (const file of fs.readdirSync(srcDir)) {
    if (!/\.(jpe?g|png)$/i.test(file)) continue;
    const out = path.join(outDir, path.basename(file, path.extname(file)) + '.webp');
    await sharp(path.join(srcDir, file))
      .rotate()
      .resize({ width: 800, withoutEnlargement: true })
      .webp({ quality: 75 })
      .toFile(out);
    console.log(path.basename(out), Math.round(fs.statSync(out).size / 1024) + ' KB');
  }
})();
