// Colors from PARALELO brand manual
export const PARALELO_COLORS = {
  cyan: '#00adc8',
  pink: '#f49dd3',
  green: '#185d1a',
  gold: '#f4c153',
  blue: '#4773fc',
  red: '#e7503b',
};

export const NAVIGATION_ITEMS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Contacto', href: '#contacto' },
];

export const SERVICES = [
  {
    id: 1,
    title: 'Diseño Gráfico',
    description: 'Creamos identidades visuales impactantes que transmiten tu esencia de marca.',
    color: PARALELO_COLORS.cyan,
    icon: 'Palette',
  },
  {
    id: 2,
    title: 'Diseño Web',
    description: 'Experiencias digitales modernas, responsivas e intuitivas.',
    color: PARALELO_COLORS.pink,
    icon: 'Code',
  },
  {
    id: 3,
    title: 'Audiovisual',
    description: 'Videos, animaciones y contenido multimedia de alta calidad.',
    color: PARALELO_COLORS.green,
    icon: 'Film',
  },
  {
    id: 4,
    title: 'Branding',
    description: 'Construcción de identidad corporativa integral y coherente.',
    color: PARALELO_COLORS.gold,
    icon: 'Sparkles',
  },
  {
    id: 5,
    title: 'Motion Graphics',
    description: 'Animaciones cautivadoras que dan vida a tus ideas.',
    color: PARALELO_COLORS.blue,
    icon: 'Zap',
  },
  {
    id: 6,
    title: 'Experiencia Digital',
    description: 'Interfaces inteligentes que conectan con tu audiencia.',
    color: PARALELO_COLORS.red,
    icon: 'Layers',
  },
];

export const PORTFOLIO_PROJECTS = [
  {
    id: 1,
    title: 'Identidad Visual TechCorp',
    category: 'Branding',
    image: '/portfolio/project-1.jpg',
    color: PARALELO_COLORS.cyan,
  },
  {
    id: 2,
    title: 'Plataforma E-commerce',
    category: 'Diseño Web',
    image: '/portfolio/project-2.jpg',
    color: PARALELO_COLORS.pink,
  },
  {
    id: 3,
    title: 'Campaña Audiovisual',
    category: 'Audiovisual',
    image: '/portfolio/project-3.jpg',
    color: PARALELO_COLORS.green,
  },
  {
    id: 4,
    title: 'Animación Corporativa',
    category: 'Motion Graphics',
    image: '/portfolio/project-4.jpg',
    color: PARALELO_COLORS.gold,
  },
  {
    id: 5,
    title: 'Rediseño UI/UX',
    category: 'Experiencia Digital',
    image: '/portfolio/project-5.jpg',
    color: PARALELO_COLORS.blue,
  },
  {
    id: 6,
    title: 'Sistema de Diseño',
    category: 'Diseño Gráfico',
    image: '/portfolio/project-6.jpg',
    color: PARALELO_COLORS.red,
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Juan García',
    company: 'TechCorp Argentina',
    text: 'El trabajo de PARALELO transformó completamente nuestra imagen de marca. Profesionales, creativos y muy atentos.',
    rating: 5,
  },
  {
    id: 2,
    name: 'María López',
    company: 'Creative Studio',
    text: 'Una agencia que entiende lo que necesitas. Excelente comunicación y resultados excepcionales.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Carlos Rodríguez',
    company: 'Digital Solutions',
    text: 'PARALELO nos ayudó a llevar nuestra presencia digital al siguiente nivel. Altamente recomendados.',
    rating: 5,
  },
];
