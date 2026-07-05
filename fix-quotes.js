const fs = require('fs');
const f = 'paraleloweb/src/constants.ts';
let c = fs.readFileSync(f, 'utf8');
c = c.replace(/src: "portfolio\/([^']+)',/g, 'src: "portfolio/$1",');
c = c.replace(/mediaType: '([^']+)",/g, "mediaType: '$1',");
c = c.replace(/category: '([^']+)",/g, "category: '$1',");
fs.writeFileSync(f, c);
console.log('quotes fixed');
