// Re-encodes full-size portfolio images (long side <= 2000px, mozjpeg q82).
// Usage: node scripts/compress-images.js <outDir>
// Reads public/portfolio/Grafico/* and writes same-named files to <outDir>.
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const outDir = process.argv[2];
if (!outDir) { console.error('Usage: node scripts/compress-images.js <outDir>'); process.exit(1); }
const srcDir = path.join(__dirname, '..', 'public', 'portfolio', 'Grafico');
fs.mkdirSync(outDir, { recursive: true });

(async () => {
  for (const file of fs.readdirSync(srcDir)) {
    if (!/\.(jpe?g)$/i.test(file)) continue;
    const input = path.join(srcDir, file);
    const output = path.join(outDir, file);
    await sharp(input)
      .rotate()
      .resize({ width: 2000, height: 2000, fit: 'inside', withoutEnlargement: true })
      .jpeg({ quality: 82, mozjpeg: true })
      .toFile(output);
    const meta = await sharp(output).metadata();
    console.log(`${file}: ${(fs.statSync(input).size / 1e6).toFixed(1)} MB -> ${(fs.statSync(output).size / 1e6).toFixed(1)} MB (${meta.width}x${meta.height})`);
  }
})();
