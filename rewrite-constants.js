const fs = require('fs');
const f = 'paraleloweb/src/constants.ts';
const data = fs.readFileSync(f, 'utf8');
const start = data.indexOf('export const PORTFOLIO_PROJECTS');
const end = data.indexOf('export const TESTIMONIALS');
const before = data.slice(0, start);
const after = data.slice(end);

const projects = `
export const PORTFOLIO_PROJECTS = [
  { id: 1, category: '3D', mediaType: 'video', src: 'portfolio/3D/piano-new.mp4', color: PARALELO_COLORS.cyan },
  { id: 2, category: '3D', mediaType: 'video', src: 'portfolio/3D/rendercaon3.mp4', color: PARALELO_COLORS.pink },
  { id: 3, category: '3D', mediaType: 'video', src: 'portfolio/3D/renderk9-2.mp4', color: PARALELO_COLORS.green },
  { id: 4, category: '3D', mediaType: 'video', src: 'portfolio/3D/robotio-new.mp4', color: PARALELO_COLORS.gold },
  { id: 5, category: '3D', mediaType: 'video', src: 'portfolio/3D/video-carrito-3d.mp4', color: PARALELO_COLORS.blue },
  { id: 6, category: '3D', mediaType: 'video', src: 'portfolio/3D/video-patineta-3d.mp4', color: PARALELO_COLORS.red },
  { id: 7, category: 'Gráfico', mediaType: 'image', src: 'portfolio/Grafico/afiche-final.jpg', color: PARALELO_COLORS.cyan },
  { id: 8, category: 'Gráfico', mediaType: 'image', src: 'portfolio/Grafico/ilustraciondigitaltp2-andrsvarelamesa-de-trabajo-1.jpg', color: PARALELO_COLORS.pink },
  { id: 9, category: 'Gráfico', mediaType: 'image', src: 'portfolio/Grafico/los-increibles-poster.jpg', color: PARALELO_COLORS.green },
  { id: 10, category: 'Gráfico', mediaType: 'image', src: 'portfolio/Grafico/lpez-micaela---copia.jpg', color: PARALELO_COLORS.gold },
  { id: 11, category: 'Gráfico', mediaType: 'image', src: 'portfolio/Grafico/parcial-1---lopez-micaela-aylen--2.jpg', color: PARALELO_COLORS.blue },
  { id: 12, category: 'Gráfico', mediaType: 'image', src: 'portfolio/Grafico/psd-final-poster-abad-pieiga-2.jpg', color: PARALELO_COLORS.red },
  { id: 13, category: 'Gráfico', mediaType: 'image', src: 'portfolio/Grafico/t1-ilustracion-digital-jpg.jpg', color: PARALELO_COLORS.cyan },
  { id: 14, category: 'Gráfico', mediaType: 'image', src: 'portfolio/Grafico/tp-1---andrs-varela-alta-01.jpg', color: PARALELO_COLORS.pink },
  { id: 15, category: 'Gráfico', mediaType: 'image', src: 'portfolio/Grafico/tp1-abad-pieiga---tratamiento-digital-de-la-imagen-ii-jpg.jpg', color: PARALELO_COLORS.green },
  { id: 16, category: 'Gráfico', mediaType: 'image', src: 'portfolio/Grafico/tp2-final-varela-andrs.jpg', color: PARALELO_COLORS.gold },
  { id: 17, category: 'Gráfico', mediaType: 'image', src: 'portfolio/Grafico/tp3.jpeg', color: PARALELO_COLORS.blue },
  { id: 18, category: 'Gráfico', mediaType: 'image', src: 'portfolio/Grafico/tp4.jpeg', color: PARALELO_COLORS.red },
  { id: 19, category: 'Gráfico', mediaType: 'image', src: 'portfolio/Grafico/tp5.jpeg', color: PARALELO_COLORS.cyan },
  { id: 20, category: 'Gráfico', mediaType: 'image', src: 'portfolio/Grafico/trabajo-practico-n1---lopez-micaela.jpg', color: PARALELO_COLORS.pink },
  { id: 21, category: 'Gráfico', mediaType: 'image', src: 'portfolio/Grafico/varelaandrstratamientofinal.jpg', color: PARALELO_COLORS.green },
  { id: 22, category: 'Motion', mediaType: 'video', src: 'portfolio/Motion/desarollo-multimedial-varela-andrs-tarea-2.mp4', color: PARALELO_COLORS.gold },
  { id: 23, category: 'Motion', mediaType: 'video', src: 'portfolio/Motion/infografa-animada.mp4', color: PARALELO_COLORS.blue },
  { id: 24, category: 'Motion', mediaType: 'video', src: 'portfolio/Motion/intro-yt-sin-sonido.mp4', color: PARALELO_COLORS.red },
  { id: 25, category: 'Motion', mediaType: 'video', src: 'portfolio/Motion/lpezmicaelap1export.mp4', color: PARALELO_COLORS.cyan },
  { id: 26, category: 'Motion', mediaType: 'video', src: 'portfolio/Motion/papas-crunch.mp4', color: PARALELO_COLORS.pink },
  { id: 27, category: 'Motion', mediaType: 'video', src: 'portfolio/Motion/video-4.mp4', color: PARALELO_COLORS.green },
  { id: 28, category: 'Motion', mediaType: 'video', src: 'portfolio/Motion/video-botellas.mp4', color: PARALELO_COLORS.gold },
  { id: 29, category: 'Motion', mediaType: 'video', src: 'portfolio/Motion/wandersailcycles.mp4', color: PARALELO_COLORS.blue },
];
`;

fs.writeFileSync(f, before + projects + '\n' + after);
console.log('constants.ts rewritten with relative paths');
