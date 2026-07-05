const fs = require('fs');
const f = 'paraleloweb/src/constants.ts';
let c = fs.readFileSync(f, 'utf8');
c = c.replace(/src: '\/portfolio\//g, 'src: "portfolio/');
fs.writeFileSync(f, c);
console.log('basepath relative paths applied');
