// Re-encodes portfolio videos to web-friendly H.264 (long side <= 1280px).
// Usage: FFMPEG=path/to/ffmpeg node scripts/compress-videos.js <outDir>
// Reads public/portfolio/{3D,Motion}/*.mp4 and writes same-named files to <outDir>.
const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const ffmpeg = process.env.FFMPEG || 'ffmpeg';
const outRoot = process.argv[2];
if (!outRoot) { console.error('Usage: node scripts/compress-videos.js <outDir>'); process.exit(1); }
const root = path.join(__dirname, '..', 'public', 'portfolio');

for (const dir of ['3D', 'Motion']) {
  fs.mkdirSync(path.join(outRoot, dir), { recursive: true });
  for (const file of fs.readdirSync(path.join(root, dir)).filter((f) => f.endsWith('.mp4'))) {
    const input = path.join(root, dir, file);
    const output = path.join(outRoot, dir, file);
    // Scale so the longer side is at most 1280, keeping even dimensions.
    const vf = "scale='if(gte(iw,ih),min(1280,iw),-2)':'if(gte(iw,ih),-2,min(1280,ih))'";
    const r = spawnSync(ffmpeg, [
      '-y', '-v', 'error', '-i', input,
      '-vf', vf, '-c:v', 'libx264', '-preset', 'slow', '-crf', '27',
      '-pix_fmt', 'yuv420p', '-movflags', '+faststart',
      '-c:a', 'aac', '-b:a', '96k', output,
    ], { stdio: 'inherit' });
    if (r.status !== 0) { console.error('FAILED', input); process.exit(1); }
    const a = fs.statSync(input).size, b = fs.statSync(output).size;
    console.log(`${dir}/${file}: ${(a / 1e6).toFixed(1)} MB -> ${(b / 1e6).toFixed(1)} MB`);
  }
}
