// Branding case studies: one page each at /branding/<slug>.
// Images are built by scripts/make-branding.js into portfolio/branding/<slug>/.

export interface BrandImage {
  /** File name in portfolio/branding/<slug>/, without extension. */
  name: string;
  alt: string;
  /** Has a <name>-sm.webp thumb (sources wider than 800px). */
  thumb?: boolean;
  /** Tile background, for logos on transparent backgrounds. */
  bg?: string;
  /** Tiles: span two columns (wide wordmarks). */
  wide?: boolean;
}

export interface BrandSection {
  id: string;
  label: string;
  title: string;
  text?: string;
  /**
   * tiles: logos on flat color tiles. gallery: photos in a masonry grid.
   * pages: manual pages side by side. longform: one tall image.
   */
  layout: 'tiles' | 'gallery' | 'pages' | 'longform';
  /** Tiles: columns on large screens (two on phones). */
  cols?: 3 | 4 | 5;
  images: BrandImage[];
  /** PDF in public/, offered as a download under the section. */
  pdf?: { href: string; label: string };
}

export interface BrandingCase {
  slug: string;
  name: string;
  /** Short line under the name. */
  tagline: string;
  summary: string;
  deliverables: string[];
  /** Main brand color: titles, buttons, accents. */
  accent: string;
  /** Text color that reads on the accent. */
  onAccent: string;
  palette: { hex: string; name?: string }[];
  /** Portfolio card image. */
  cover: string;
  sections: BrandSection[];
}

const img = (name: string, alt: string, extra: Partial<BrandImage> = {}): BrandImage => ({ name, alt, ...extra });

const BOXTER = { cream: '#F6ECEA', pink: '#E0BFB8', orange: '#C95103', wine: '#80011F' };
const ZEN = { rust: '#AE4E2B', sand: '#E2CBA3', olive: '#A49973', green: '#4A5A43', paper: '#F6F1E8' };

export const BRANDING_CASES: BrandingCase[] = [
  {
    slug: 'boxter',
    name: 'Boxter',
    tagline: 'Fisioterapia veterinaria',
    summary:
      'Identidad visual para Boxter, un espacio de fisioterapia y rehabilitación para mascotas. El isotipo nace de la forma de una nariz de perro y recorre toda la marca: el logo, las piezas para redes, la papelería y las placas informativas.',
    deliverables: ['Logo principal', 'Logo horizontal', 'Isotipo', 'Paleta cromática', 'Tipografías', 'Piezas para redes', 'Placas informativas', 'Manual de identidad'],
    accent: BOXTER.orange,
    onAccent: '#FFFFFF',
    palette: [
      { hex: BOXTER.cream },
      { hex: BOXTER.pink },
      { hex: BOXTER.orange },
      { hex: BOXTER.wine },
    ],
    cover: 'post-logo-sm',
    sections: [
      {
        id: 'logo',
        label: 'Logotipo',
        title: 'Un logo, varias formas',
        text: 'La versión apilada es la principal; la horizontal resuelve los espacios angostos. Las dos funcionan en rosa, blanco y negro sobre los colores de la marca.',
        layout: 'tiles',
        images: [
          img('logo-rosa', 'Logo principal de Boxter en rosa sobre naranja', { bg: BOXTER.orange }),
          img('logo-blanco', 'Logo principal de Boxter en blanco sobre bordó', { bg: BOXTER.wine }),
          img('logo-negro', 'Logo principal de Boxter en negro sobre crema', { bg: BOXTER.cream }),
          img('horizontal-rosa', 'Logo horizontal de Boxter en rosa sobre bordó', { bg: BOXTER.wine }),
          img('horizontal-blanco', 'Logo horizontal de Boxter en blanco sobre naranja', { bg: BOXTER.orange }),
          img('horizontal-negro', 'Logo horizontal de Boxter en negro sobre rosa', { bg: BOXTER.pink }),
        ],
      },
      {
        id: 'isotipo',
        label: 'Isotipo',
        title: 'La nariz como firma',
        text: 'El isotipo funciona solo: como avatar, como sello o como recurso gráfico en las piezas.',
        layout: 'tiles',
        images: [
          img('isotipo-rosa', 'Isotipo de Boxter en rosa sobre bordó', { bg: BOXTER.wine }),
          img('isotipo-blanco', 'Isotipo de Boxter en blanco sobre naranja', { bg: BOXTER.orange }),
          img('isotipo-negro', 'Isotipo de Boxter en negro sobre rosa', { bg: BOXTER.pink }),
        ],
      },
      {
        id: 'redes',
        label: 'Aplicaciones',
        title: 'Redes y piezas impresas',
        layout: 'gallery',
        images: [
          img('post-logo', 'Publicación con el logo de Boxter sobre naranja', { thumb: true }),
          img('feed', 'Pieza vertical de Boxter con el isotipo en grande', { thumb: true }),
          img('post-isotipo-bordo', 'Publicación con el isotipo sobre bordó', { thumb: true }),
          img('placa', 'Placas informativas de Boxter', { thumb: true }),
          img('post-horizontal', 'Publicación con el logo horizontal sobre bordó', { thumb: true }),
          img('post-isotipo-naranja', 'Publicación con el isotipo sobre naranja', { thumb: true }),
          img('post-isotipo-rosa', 'Publicación con el isotipo naranja sobre rosa', { thumb: true }),
        ],
      },
      {
        id: 'manual',
        label: 'Manual de identidad',
        title: 'Todo el sistema, en un documento',
        text: 'Paleta, tipografías, versiones del logo, isotipo y aplicaciones.',
        layout: 'pages',
        images: Array.from({ length: 12 }, (_, i) =>
          img(`manual-${String(i + 1).padStart(2, '0')}`, `Manual de identidad de Boxter, página ${i + 1}`, { thumb: true }),
        ),
        pdf: { href: 'portfolio/BOXTER/Identidad Visual Boxter (1).pdf', label: 'Descargar manual (PDF, 26 MB)' },
      },
    ],
  },
  {
    slug: 'modo-zen',
    name: 'Modo Zen',
    tagline: 'Identidad y packaging',
    summary:
      'Identidad visual para Modo Zen. El símbolo reúne formas orgánicas, una hoja, la luna, una flor y un cactus, que hablan de regeneración, conexión, naturaleza y creatividad. Una paleta de tierras y verdes lo lleva del logo al packaging.',
    deliverables: ['Logo principal', 'Variantes de color', 'Símbolo', 'Sellos', 'Paleta de colores', 'Etiquetas', 'Packaging', 'Cartelería', 'Manual de marca'],
    accent: ZEN.green,
    onAccent: '#FFFFFF',
    palette: [
      { hex: ZEN.rust },
      { hex: ZEN.sand },
      { hex: ZEN.olive },
      { hex: ZEN.green },
      { hex: '#FFFFFF' },
    ],
    cover: 'cartel-sm',
    sections: [
      {
        id: 'logo',
        label: 'Logotipo',
        title: 'Formas que se ordenan',
        cols: 4,
        text: 'El símbolo apila cada elemento como un pequeño jardín. Se usa a color o en una sola tinta, según el fondo.',
        layout: 'tiles',
        images: [
          img('logo-principal', 'Logo principal de Modo Zen a color', { bg: '#FFFFFF' }),
          img('logo-blanco', 'Logo de Modo Zen en blanco sobre verde', { bg: ZEN.green }),
          img('logo-4', 'Logo de Modo Zen en arena sobre terracota', { bg: ZEN.rust }),
          img('logo-3', 'Logo de Modo Zen con texto terracota', { bg: ZEN.paper }),
          img('logo-2', 'Logo de Modo Zen con texto oliva', { bg: ZEN.green }),
          img('logo-5', 'Logo de Modo Zen en verde', { bg: ZEN.sand }),
          img('logo-negro', 'Logo de Modo Zen en negro', { bg: ZEN.paper }),
          img('simbolo', 'Símbolo de Modo Zen sin el nombre', { bg: ZEN.sand }),
          img('nombre-1', 'Nombre de Modo Zen en blanco', { bg: ZEN.rust, wide: true }),
          img('nombre-2', 'Nombre de Modo Zen en verde', { bg: ZEN.sand, wide: true }),
        ],
      },
      {
        id: 'sellos',
        label: 'Sellos',
        title: 'Versiones circulares',
        cols: 5,
        text: 'Para etiquetas, stickers y perfiles en redes.',
        layout: 'tiles',
        images: Array.from({ length: 10 }, (_, i) =>
          img(`sello-${i + 1}`, `Sello circular de Modo Zen, versión ${i + 1}`, { bg: ZEN.paper }),
        ),
      },
      {
        id: 'aplicaciones',
        label: 'Aplicaciones',
        title: 'La marca en el mundo',
        layout: 'gallery',
        images: [
          img('cartel', 'Cartel circular de Modo Zen en una pared', { thumb: true }),
          img('bolsa', 'Bolsa de papel kraft con el logo de Modo Zen', { thumb: true }),
          img('vela', 'Vela y caja con el logo de Modo Zen', { thumb: true }),
          img('etiquetas', 'Etiquetas circulares de Modo Zen en verde y blanco', { thumb: true }),
          img('etiquetas-2', 'Etiqueta colgante de Modo Zen con texto terracota', { thumb: true }),
          img('etiquetas-3', 'Etiqueta colgante de Modo Zen con texto verde', { thumb: true }),
        ],
      },
      {
        id: 'manual',
        label: 'Manual de marca',
        title: 'El sistema completo',
        text: 'Proceso, paleta, alternativas de uso y mockups.',
        layout: 'longform',
        images: [img('manual-01', 'Manual de marca de Modo Zen', { thumb: true })],
        pdf: { href: 'portfolio/MODO ZEN/MANUAL DE MARCA MODO ZEN.pdf', label: 'Descargar manual (PDF, 32 MB)' },
      },
    ],
  },
];

export const brandingImage = (slug: string, name: string) => `portfolio/branding/${slug}/${name}.webp`;
