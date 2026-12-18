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
    category: 'Branding',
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
  /** Branding projects: case page on this site, e.g. /branding/boxter. */
  page?: string;
  title?: string;
  description?: string;
  /** Grid preview image; defaults to portfolio/thumbs/<name>.webp for images. */
  thumb?: string;
  /** Mockup shown in the card and modal; `src` is then the plain file, reached with "Ver archivo original". */
  mockup?: string;
  /** Kept in the repo but never shown on the page. */
  hidden?: boolean;
  /** Shown first and always visible; the rest sit behind "Ver más". */
  featured?: boolean;
  // 3D videos: where the looped clip starts/ends (seconds), overriding the default.
  clipStart?: number;
  clipEnd?: number;
}

export const PORTFOLIO_PROJECTS: readonly PortfolioProject[] = [
  // Branding: each card opens its own case page (see src/branding.ts).
  {
    id: 201,
    featured: true,
    category: 'Branding',
    mediaType: 'image',
    src: 'portfolio/branding/boxter/post-logo.webp',
    thumb: 'portfolio/branding/boxter/post-logo-sm.webp',
    width: 1182,
    height: 1182,
    color: '#C95103',
    page: '/branding/boxter',
    title: 'Boxter',
    description: 'Identidad visual para un espacio de fisioterapia veterinaria: logo, isotipo, redes y manual de marca.',
  },
  {
    id: 202,
    featured: true,
    category: 'Branding',
    mediaType: 'image',
    src: 'portfolio/branding/modo-zen/cartel.webp',
    thumb: 'portfolio/branding/modo-zen/cartel-sm.webp',
    width: 2000,
    height: 1333,
    color: '#4A5A43',
    page: '/branding/modo-zen',
    title: 'Modo Zen',
    description: 'Marca de formas orgánicas y tonos tierra: logo, sellos, etiquetas, packaging y manual de marca.',
  },

  // Selección: featured works, always shown first.
  { id: 101, featured: true, category: 'Gráfico', mediaType: 'image', src: 'portfolio/Selección/Boba_Cuadro.jpg', mockup: 'portfolio/Selección/Boba_Cuadro_Mockup.png', thumb: 'portfolio/thumbs/mockup-boba.webp', width: 3508, height: 2481, color: PARALELO_COLORS.cyan },
  { id: 102, featured: true, category: 'Gráfico', mediaType: 'image', src: 'portfolio/Selección/IT.jpg', mockup: 'portfolio/Selección/IT_Mockup.jpg', thumb: 'portfolio/thumbs/mockup-it.webp', width: 1080, height: 1350, color: PARALELO_COLORS.pink },
  { id: 103, featured: true, category: 'Gráfico', mediaType: 'image', src: 'portfolio/Selección/Spiderman.jpg', mockup: 'portfolio/Selección/Spiderman_Mockup.jpg', thumb: 'portfolio/thumbs/mockup-spiderman.webp', width: 594, height: 726, color: PARALELO_COLORS.green },
  { id: 104, featured: true, category: 'Gráfico', mediaType: 'image', src: 'portfolio/Selección/NiñoLobo.jpg', mockup: 'portfolio/Selección/NiñoLobo_Mockup.jpg', thumb: 'portfolio/thumbs/mockup-ninolobo.webp', width: 2160, height: 2700, color: PARALELO_COLORS.gold },
  { id: 105, featured: true, category: 'Motion', mediaType: 'video', src: 'portfolio/Selección/Desarollo Multimedial-Varela Andrés-Tarea 2.mp4', width: 1280, height: 720, color: PARALELO_COLORS.blue },
  { id: 106, featured: true, category: 'Motion', mediaType: 'video', src: 'portfolio/Selección/INTRO YT SIN SONIDO.mp4', width: 1280, height: 720, color: PARALELO_COLORS.red },
  { id: 107, featured: true, category: 'Motion', mediaType: 'video', src: 'portfolio/Selección/López_Micaela_P1_Export.mp4', width: 1280, height: 720, color: PARALELO_COLORS.cyan },
  { id: 108, featured: true, category: 'Motion', mediaType: 'video', src: 'portfolio/Selección/WandersailCycles.mp4', width: 1280, height: 720, color: PARALELO_COLORS.pink },
  { id: 109, featured: true, category: 'Motion', mediaType: 'video', src: 'portfolio/Selección/papas crunch.mp4', width: 1280, height: 720, color: PARALELO_COLORS.green },
  { id: 110, featured: true, category: '3D', mediaType: 'video', src: 'portfolio/Selección/video 360 muñequito loop.mp4', width: 1280, height: 720, color: PARALELO_COLORS.gold },
  { id: 111, featured: true, category: 'Motion', mediaType: 'video', src: 'portfolio/Selección/video 4.mp4', width: 1280, height: 720, color: PARALELO_COLORS.blue },
  { id: 112, featured: true, category: '3D', mediaType: 'video', src: 'portfolio/Selección/Carrito.mp4', width: 1920, height: 1080, color: PARALELO_COLORS.blue },
  { id: 113, featured: true, category: '3D', mediaType: 'video', src: 'portfolio/Selección/Cañon3.mp4', width: 1920, height: 1080, color: PARALELO_COLORS.pink },
  { id: 114, featured: true, category: '3D', mediaType: 'video', src: 'portfolio/Selección/Moto.mp4', width: 1920, height: 1080, color: PARALELO_COLORS.red },
  { id: 115, featured: true, category: '3D', mediaType: 'video', src: 'portfolio/Selección/Piano.mp4', width: 1920, height: 1080, color: PARALELO_COLORS.cyan },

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
  { id: 1, hidden: true, category: '3D', mediaType: 'video', src: 'portfolio/3D/piano-new.mp4', clipEnd: 4.55, width: 1280, height: 720, color: PARALELO_COLORS.cyan },
  { id: 2, hidden: true, category: '3D', mediaType: 'video', src: 'portfolio/3D/rendercaon3.mp4', width: 1280, height: 720, color: PARALELO_COLORS.pink },
  { id: 3, category: '3D', mediaType: 'video', src: 'portfolio/3D/RenderK9-2.mp4', width: 1280, height: 720, color: PARALELO_COLORS.green },
  { id: 4, featured: true, category: '3D', mediaType: 'video', src: 'portfolio/3D/Robotio.mp4', clipEnd: 4.55, width: 1280, height: 720, color: PARALELO_COLORS.gold },
  { id: 5, hidden: true, category: '3D', mediaType: 'video', src: 'portfolio/3D/video-carrito-3d.mp4', clipStart: 2.9, clipEnd: 5.15, width: 1280, height: 720, color: PARALELO_COLORS.blue },
  { id: 6, hidden: true, category: '3D', mediaType: 'video', src: 'portfolio/3D/video-patineta-3d.mp4', width: 1280, height: 720, color: PARALELO_COLORS.red },
  { id: 7, category: 'Gráfico', mediaType: 'image', src: 'portfolio/Grafico/afiche-final.jpg', width: 1080, height: 1350, color: PARALELO_COLORS.cyan },
  { id: 9, category: 'Gráfico', mediaType: 'image', src: 'portfolio/Grafico/los-increibles-poster.jpg', width: 596, height: 843, color: PARALELO_COLORS.green },
  { id: 10, category: 'Gráfico', mediaType: 'image', src: 'portfolio/Grafico/lpez-micaela---copia.jpg', width: 2000, height: 2000, color: PARALELO_COLORS.gold },
  { id: 11, category: 'Gráfico', mediaType: 'image', src: 'portfolio/Grafico/parcial-1---lopez-micaela-aylen--2.jpg', width: 1200, height: 1600, color: PARALELO_COLORS.blue },
  { id: 14, category: 'Gráfico', mediaType: 'image', src: 'portfolio/Grafico/tp-1---andrs-varela-alta-01.jpg', width: 1499, height: 2000, color: PARALELO_COLORS.pink },
  { id: 15, category: 'Gráfico', mediaType: 'image', src: 'portfolio/Grafico/tp1-abad-pieiga---tratamiento-digital-de-la-imagen-ii-jpg.jpg', width: 2000, height: 1600, color: PARALELO_COLORS.green },
  { id: 17, category: 'Gráfico', mediaType: 'image', src: 'portfolio/Grafico/tp3.jpeg', width: 1131, height: 1600, color: PARALELO_COLORS.blue },
  { id: 18, category: 'Gráfico', mediaType: 'image', src: 'portfolio/Grafico/tp4.jpeg', width: 1080, height: 1350, color: PARALELO_COLORS.red },
  { id: 19, category: 'Gráfico', mediaType: 'image', src: 'portfolio/Grafico/tp5.jpeg', width: 1280, height: 1600, color: PARALELO_COLORS.cyan },
  { id: 20, category: 'Gráfico', mediaType: 'image', src: 'portfolio/Grafico/trabajo-practico-n1---lopez-micaela.jpg', width: 1401, height: 2000, color: PARALELO_COLORS.pink },
  { id: 21, hidden: true, category: 'Gráfico', mediaType: 'image', src: 'portfolio/Grafico/varelaandrstratamientofinal.jpg', width: 2000, height: 1414, color: PARALELO_COLORS.green },
  { id: 23, hidden: true, category: 'Motion', mediaType: 'video', src: 'portfolio/Motion/infografa-animada.mp4', width: 1280, height: 698, color: PARALELO_COLORS.blue },
  { id: 28, hidden: true, category: 'Motion', mediaType: 'video', src: 'portfolio/Motion/video-botellas.mp4', width: 1280, height: 720, color: PARALELO_COLORS.gold },
];

// Client quotes. `company` is optional and is hidden on the card when empty.
export const TESTIMONIALS = [
  {
    id: 1,
    name: "Victoria D'Arezzo",
    company: '',
    text: 'Paralelo transformó por completo la forma en que presentamos nuestros productos. Su manejo del motion graphics y el diseño sonoro le dio a nuestra marca un nivel de profesionalismo que superó cualquier expectativa.',
  },
  {
    id: 2,
    name: 'Santiago Nicolas Martinez',
    company: '',
    text: 'Trabajar con ellos fue sumamente ágil. Entendieron nuestra visión desde el primer boceto y lograron crear una experiencia interactiva que retiene a los usuarios el doble de tiempo que nuestra web anterior.',
  },
  {
    id: 3,
    name: 'Carolina Zahnd',
    company: '',
    text: 'Necesitábamos un impacto visual fuerte para nuestra conferencia anual y el equipo de Paralelo se lució. La sincronización entre las visuales en pantalla gigante y la identidad gráfica del evento dejó a todos los asistentes fascinados.',
  },
  {
    id: 4,
    name: 'Tomás Malbran',
    company: '',
    text: 'Lograron traducir conceptos técnicos muy complejos en una serie de videos explicativos dinámicos y claros. Hoy son nuestra herramienta principal de ventas.',
  },
];
