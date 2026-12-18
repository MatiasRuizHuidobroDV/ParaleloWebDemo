// Colors from PARALELO brand manual
export const PARALELO_COLORS = {
  cyan: '#00adc8',
  pink: '#f49dd3',
  green: '#185d1a',
  gold: '#f4c153',
  blue: '#4773fc',
  red: '#e7503b',
};

// Video intro above the hero.
export const INTRO_VIDEO = 'portfolio/Motion/Demo-Reel-Final_WEB.mp4';
// One text per scroll, each split into lines.
export const INTRO_TEXTS = [
  { lines: ['Insights', 'estratégicos', 'relevantes'], color: PARALELO_COLORS.red },
  { lines: ['Creatividad', 'saliente &', 'AI-friendly.'], color: PARALELO_COLORS.red },
  { lines: ['Para usuarios', 'que quieren', 'ir más lejos.'], color: '#ffffff' },
];

export const NAVIGATION_ITEMS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Contacto', href: '#contacto' },
];

// `category` is the portfolio filter each service card opens.
export const PORTFOLIO_FILTER_EVENT = 'portfolio:filter';

export const SERVICES = [
  {
    id: 1,
    title: 'Diseño Gráfico',
    description: 'Creamos identidades visuales impactantes que transmiten tu esencia de marca.',
    color: PARALELO_COLORS.cyan,
    icon: 'Palette',
    category: 'Gráfico',
  },
  {
    id: 2,
    title: 'Diseño Web',
    description: 'Experiencias digitales modernas, responsivas e intuitivas.',
    color: PARALELO_COLORS.pink,
    icon: 'Code',
    category: 'Web',
  },
  {
    id: 3,
    title: 'Audiovisual',
    description: 'Videos, animaciones y contenido multimedia de alta calidad.',
    color: PARALELO_COLORS.green,
    icon: 'Film',
    category: '3D',
  },
  {
    id: 4,
    title: 'Branding',
    description: 'Construcción de identidad corporativa integral y coherente.',
    color: PARALELO_COLORS.gold,
    icon: 'Sparkles',
    category: 'Gráfico',
  },
  {
    id: 5,
    title: 'Motion Graphics',
    description: 'Animaciones cautivadoras que dan vida a tus ideas.',
    color: PARALELO_COLORS.blue,
    icon: 'Zap',
    category: 'Motion',
  },
  {
    id: 6,
    title: 'Experiencia Digital',
    description: 'Interfaces inteligentes que conectan con tu audiencia.',
    color: PARALELO_COLORS.red,
    icon: 'Layers',
    category: 'Web',
  },
];


export interface PortfolioProject {
  id: number;
  category: string;
  mediaType: 'image' | 'video';
  src: string;
  width: number;
  height: number;
  color: string;
  /** Web projects: live site (opens in a new tab instead of the media modal). */
  href?: string;
  title?: string;
  description?: string;
  /** Grid preview image; defaults to portfolio/thumbs/<name>.webp for images. */
  thumb?: string;
  // 3D videos: where the looped clip starts/ends (seconds), overriding the default.
  clipStart?: number;
  clipEnd?: number;
}

export const PORTFOLIO_PROJECTS: readonly PortfolioProject[] = [
  {
    id: 32,
    category: 'Web',
    mediaType: 'image',
    src: 'portfolio/Web/landing-nimbo.webp',
    thumb: 'portfolio/Web/landing-nimbo.webp',
    width: 1000,
    height: 625,
    color: PARALELO_COLORS.blue,
    href: 'https://matiasruizhuidobrodv.github.io/landingwebdemo/',
    title: 'Nimbo',
    description: 'Landing page de una app de finanzas personales: propuesta de valor, funciones, precios y captura de emails.',
  },
  {
    id: 30,
    category: 'Web',
    mediaType: 'image',
    src: 'portfolio/Web/hoardforge.webp',
    thumb: 'portfolio/Web/hoardforge.webp',
    width: 1000,
    height: 625,
    color: PARALELO_COLORS.red,
    href: 'https://matiasruizhuidobrodv.github.io/demo-market/',
    title: 'Hoardforge',
    description: 'Tienda demo de miniaturas, terreno y dados impresos en 3D para juegos de rol. Carrito y selector de idioma EN/ES.',
  },
  {
    id: 31,
    category: 'Web',
    mediaType: 'image',
    src: 'portfolio/Web/hotel-brisa.webp',
    thumb: 'portfolio/Web/hotel-brisa.webp',
    width: 1000,
    height: 625,
    color: PARALELO_COLORS.gold,
    href: 'https://matiasruizhuidobrodv.github.io/HotelWebDemo/',
    title: 'Hotel Brisa',
    description: 'Sitio de un hotel boutique en Mendoza: habitaciones, comodidades, ubicación, reseñas y reservas.',
  },
  { id: 1, category: '3D', mediaType: 'video', src: 'portfolio/3D/piano-new.mp4', clipEnd: 4.55, width: 1280, height: 720, color: PARALELO_COLORS.cyan },
  { id: 2, category: '3D', mediaType: 'video', src: 'portfolio/3D/rendercaon3.mp4', width: 1280, height: 720, color: PARALELO_COLORS.pink },
  { id: 3, category: '3D', mediaType: 'video', src: 'portfolio/3D/RenderK9-2.mp4', width: 1280, height: 720, color: PARALELO_COLORS.green },
  { id: 4, category: '3D', mediaType: 'video', src: 'portfolio/3D/robotio-new.mp4', clipEnd: 4.55, width: 1280, height: 720, color: PARALELO_COLORS.gold },
  { id: 5, category: '3D', mediaType: 'video', src: 'portfolio/3D/video-carrito-3d.mp4', clipStart: 2.9, clipEnd: 5.15, width: 1280, height: 720, color: PARALELO_COLORS.blue },
  { id: 6, category: '3D', mediaType: 'video', src: 'portfolio/3D/video-patineta-3d.mp4', width: 1280, height: 720, color: PARALELO_COLORS.red },
  { id: 7, category: 'Gráfico', mediaType: 'image', src: 'portfolio/Grafico/afiche-final.jpg', width: 1080, height: 1350, color: PARALELO_COLORS.cyan },
  { id: 8, category: 'Gráfico', mediaType: 'image', src: 'portfolio/Grafico/ilustraciondigitaltp2-andrsvarelamesa-de-trabajo-1.jpg', width: 2000, height: 1414, color: PARALELO_COLORS.pink },
  { id: 9, category: 'Gráfico', mediaType: 'image', src: 'portfolio/Grafico/los-increibles-poster.jpg', width: 596, height: 843, color: PARALELO_COLORS.green },
  { id: 10, category: 'Gráfico', mediaType: 'image', src: 'portfolio/Grafico/lpez-micaela---copia.jpg', width: 2000, height: 2000, color: PARALELO_COLORS.gold },
  { id: 11, category: 'Gráfico', mediaType: 'image', src: 'portfolio/Grafico/parcial-1---lopez-micaela-aylen--2.jpg', width: 1200, height: 1600, color: PARALELO_COLORS.blue },
  { id: 12, category: 'Gráfico', mediaType: 'image', src: 'portfolio/Grafico/psd-final-poster-abad-pieiga-2.jpg', width: 1080, height: 1350, color: PARALELO_COLORS.red },
  { id: 13, category: 'Gráfico', mediaType: 'image', src: 'portfolio/Grafico/t1-ilustracion-digital-jpg.jpg', width: 594, height: 726, color: PARALELO_COLORS.cyan },
  { id: 14, category: 'Gráfico', mediaType: 'image', src: 'portfolio/Grafico/tp-1---andrs-varela-alta-01.jpg', width: 1499, height: 2000, color: PARALELO_COLORS.pink },
  { id: 15, category: 'Gráfico', mediaType: 'image', src: 'portfolio/Grafico/tp1-abad-pieiga---tratamiento-digital-de-la-imagen-ii-jpg.jpg', width: 2000, height: 1600, color: PARALELO_COLORS.green },
  { id: 16, category: 'Gráfico', mediaType: 'image', src: 'portfolio/Grafico/tp2-final-varela-andrs.jpg', width: 1600, height: 2000, color: PARALELO_COLORS.gold },
  { id: 17, category: 'Gráfico', mediaType: 'image', src: 'portfolio/Grafico/tp3.jpeg', width: 1131, height: 1600, color: PARALELO_COLORS.blue },
  { id: 18, category: 'Gráfico', mediaType: 'image', src: 'portfolio/Grafico/tp4.jpeg', width: 1080, height: 1350, color: PARALELO_COLORS.red },
  { id: 19, category: 'Gráfico', mediaType: 'image', src: 'portfolio/Grafico/tp5.jpeg', width: 1280, height: 1600, color: PARALELO_COLORS.cyan },
  { id: 20, category: 'Gráfico', mediaType: 'image', src: 'portfolio/Grafico/trabajo-practico-n1---lopez-micaela.jpg', width: 1401, height: 2000, color: PARALELO_COLORS.pink },
  { id: 21, category: 'Gráfico', mediaType: 'image', src: 'portfolio/Grafico/varelaandrstratamientofinal.jpg', width: 2000, height: 1414, color: PARALELO_COLORS.green },
  { id: 22, category: 'Motion', mediaType: 'video', src: 'portfolio/Motion/desarollo-multimedial-varela-andrs-tarea-2.mp4', width: 1280, height: 720, color: PARALELO_COLORS.gold },
  { id: 23, category: 'Motion', mediaType: 'video', src: 'portfolio/Motion/infografa-animada.mp4', width: 1280, height: 698, color: PARALELO_COLORS.blue },
  { id: 24, category: 'Motion', mediaType: 'video', src: 'portfolio/Motion/intro-yt-sin-sonido.mp4', width: 1280, height: 720, color: PARALELO_COLORS.red },
  { id: 25, category: 'Motion', mediaType: 'video', src: 'portfolio/Motion/lpezmicaelap1export.mp4', width: 720, height: 1280, color: PARALELO_COLORS.cyan },
  { id: 26, category: 'Motion', mediaType: 'video', src: 'portfolio/Motion/papas-crunch.mp4', width: 1280, height: 720, color: PARALELO_COLORS.pink },
  { id: 27, category: 'Motion', mediaType: 'video', src: 'portfolio/Motion/video-4.mp4', width: 720, height: 1280, color: PARALELO_COLORS.green },
  { id: 28, category: 'Motion', mediaType: 'video', src: 'portfolio/Motion/video-botellas.mp4', width: 1280, height: 720, color: PARALELO_COLORS.gold },
  { id: 29, category: 'Motion', mediaType: 'video', src: 'portfolio/Motion/WandersailCycles.mp4', width: 1280, height: 720, color: PARALELO_COLORS.blue },
];

// TODO: placeholders. Replace with real client quotes (and their permission) before publishing.
export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Nombre Apellido',
    company: 'Empresa 1',
    text: 'Acá va el testimonio de un cliente sobre cómo fue trabajar con PARALELO y qué cambió en su marca.',
  },
  {
    id: 2,
    name: 'Nombre Apellido',
    company: 'Empresa 2',
    text: 'Acá va una opinión corta y directa.',
  },
  {
    id: 3,
    name: 'Nombre Apellido',
    company: 'Empresa 3',
    text: 'Acá va un testimonio más largo: qué necesitaba el cliente, cómo fue el proceso, qué le entregamos y qué resultados vio después del lanzamiento.',
  },
  {
    id: 4,
    name: 'Nombre Apellido',
    company: 'Empresa 4',
    text: 'Acá va lo que el cliente destaca de la comunicación y de los tiempos de entrega.',
  },
  {
    id: 5,
    name: 'Nombre Apellido',
    company: 'Empresa 5',
    text: 'Acá va un testimonio sobre un proyecto web o audiovisual en particular.',
  },
  {
    id: 6,
    name: 'Nombre Apellido',
    company: 'Empresa 6',
    text: 'Acá va la recomendación del cliente para quien esté pensando en trabajar con nosotros.',
  },
];
