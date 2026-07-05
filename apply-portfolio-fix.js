const fs = require('fs');
const path = require('path');

const srcBase = path.join('paraleloweb', 'src', 'porfolio');
const dstBase = path.join('paraleloweb', 'public', 'portfolio_safe');

function safeName(name) {
  return name
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9.\-]/g, '');
}

function copyDir(src, dst, folder) {
  const s = path.join(src, folder);
  const d = path.join(dst, folder);
  fs.mkdirSync(d, { recursive: true });
  for (const file of fs.readdirSync(s)) {
    const srcFile = path.join(s, file);
    const dstFile = path.join(d, safeName(file));
    fs.copyFileSync(srcFile, dstFile);
  }
}

if (fs.existsSync(dstBase)) fs.rmSync(dstBase, { recursive: true });
fs.mkdirSync(dstBase, { recursive: true });

copyDir(srcBase, dstBase, '3D');
copyDir(srcBase, dstBase, 'Gráfico');
copyDir(srcBase, dstBase, 'Motion');

const oldPortfolio = path.join('paraleloweb', 'public', 'portfolio');
if (fs.existsSync(oldPortfolio)) fs.rmSync(oldPortfolio, { recursive: true });
fs.renameSync(dstBase, oldPortfolio);

console.log('safe portfolio applied');
