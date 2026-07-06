const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, '..', 'src', 'portfolio');
const destDir = path.join(__dirname, '..', 'public', 'portfolio');

if (!fs.existsSync(srcDir)) {
  console.log('Source portfolio directory not found at:', srcDir);
  console.log('Skipping portfolio sync. Files already in public/portfolio/.');
  process.exit(0);
}

function slugifyFile(name) {
  const ext = path.extname(name);
  const base = path.basename(name, ext);
  return (
    base
      .toLowerCase()
      .replace(/ /g, '-')
      .replace(/[^a-z0-9-]/g, '') + ext
  );
}

function slugifyDir(name) {
  return name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9-]/g, '');
}

function walk(src, dest) {
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }

  const entries = fs.readdirSync(src, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    if (entry.isDirectory()) {
      walk(srcPath, path.join(dest, slugifyDir(entry.name)));
    } else {
      const destName = slugifyFile(entry.name);
      const destPath = path.join(dest, destName);
      fs.copyFileSync(srcPath, destPath);
      console.log(`${path.join(entry.name)}  ->  ${destName}`);
    }
  }
}

walk(srcDir, destDir);
console.log('\nPortfolio files synced to public/portfolio/');
