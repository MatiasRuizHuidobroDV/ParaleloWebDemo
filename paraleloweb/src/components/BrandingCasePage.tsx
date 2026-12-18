'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Download, X } from 'lucide-react';
import { BRANDING_CASES, brandingImage, type BrandImage, type BrandSection, type BrandingCase } from '../branding';
import { assetPath } from '../utils/assetPath';
import SectionTitle from './SectionTitle';
import Footer from './Footer';

const TILE_COLS = { 3: 'lg:grid-cols-3', 4: 'lg:grid-cols-4', 5: 'lg:grid-cols-5' } as const;

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
};

type Lightbox = { images: BrandImage[]; index: number } | null;

function CaseHeader() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 h-16 bg-white/90 backdrop-blur-xl border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <Link href="/" aria-label="Paralelo, inicio">
          <img src={assetPath('logo-full.svg')} alt="Paralelo" className="h-9 w-auto" />
        </Link>
        <Link
          href="/#portfolio"
          className="group inline-flex items-center gap-2 font-medium text-slate-700 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft size={18} className="transition-transform group-hover:-translate-x-1" />
          Volver al portfolio
        </Link>
      </div>
    </header>
  );
}

// Soft blobs in the brand's colors, like the home page decor.
function Decor({ colors }: { colors: string[] }) {
  const spots = [
    { top: '2%', left: '-8%', size: 460 },
    { top: '10%', right: '-10%', size: 520 },
    { top: '38%', left: '-12%', size: 420 },
    { top: '62%', right: '-8%', size: 480 },
    { top: '84%', left: '20%', size: 420 },
  ];
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {spots.map((s, i) => {
        const c = colors[i % colors.length];
        return (
          <div
            key={i}
            className={`absolute rounded-full ${i % 2 ? 'hero-float-alt' : 'hero-float'}`}
            style={{
              top: s.top,
              left: s.left,
              right: s.right,
              width: s.size,
              height: s.size,
              opacity: 0.35,
              background: `radial-gradient(closest-side, ${c}, ${c}99 40%, ${c}00)`,
            }}
          />
        );
      })}
    </div>
  );
}

function SectionHeading({ section, accent }: { section: BrandSection; accent: string }) {
  return (
    <motion.div {...reveal} className="max-w-3xl mb-10">
      <p className="text-sm font-bold uppercase tracking-[0.2em]" style={{ color: accent }}>
        {section.label}
      </p>
      <h2 className="mt-2 text-3xl md:text-5xl font-bold text-gray-900 leading-tight">{section.title}</h2>
      {section.text && <p className="mt-4 text-lg text-gray-600">{section.text}</p>}
    </motion.div>
  );
}

function Section({
  brand,
  section,
  onOpen,
}: {
  brand: BrandingCase;
  section: BrandSection;
  onOpen: (images: BrandImage[], index: number) => void;
}) {
  const src = (im: BrandImage, small = false) => assetPath(brandingImage(brand.slug, small && im.thumb ? `${im.name}-sm` : im.name));

  return (
    <section id={section.id} className="py-14 md:py-20 scroll-mt-20">
      <SectionHeading section={section} accent={brand.accent} />

      {section.layout === 'tiles' && (
        <div className={`grid grid-cols-2 gap-4 md:gap-6 ${TILE_COLS[section.cols ?? 3]}`}>
          {section.images.map((im, i) => (
            <motion.div
              key={im.name}
              {...reveal}
              transition={{ ...reveal.transition, delay: (i % 5) * 0.06 }}
              whileHover={{ y: -4 }}
              className={`rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 flex items-center justify-center overflow-hidden ring-1 ring-black/5 ${
                im.wide ? 'col-span-2 aspect-[2/1]' : 'aspect-square'
              }`}
              style={{ backgroundColor: im.bg ?? '#ffffff' }}
            >
              <img
                src={src(im, true)}
                alt={im.alt}
                loading="lazy"
                className={`w-full h-full object-contain ${im.wide ? 'px-[10%] py-[14%]' : 'p-[14%]'}`}
              />
            </motion.div>
          ))}
        </div>
      )}

      {section.layout === 'gallery' && (
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6">
          {section.images.map((im, i) => (
            <motion.button
              key={im.name}
              type="button"
              {...reveal}
              transition={{ ...reveal.transition, delay: (i % 3) * 0.08 }}
              onClick={() => onOpen(section.images, i)}
              aria-label={`Ampliar: ${im.alt}`}
              className="group relative block w-full mb-6 break-inside-avoid rounded-xl overflow-hidden bg-gray-100 shadow-md hover:shadow-xl transition-shadow duration-300 cursor-zoom-in"
            >
              <img
                src={src(im, true)}
                alt={im.alt}
                loading="lazy"
                className="w-full h-auto transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span
                className="absolute bottom-0 left-0 h-1 w-0 group-hover:w-full transition-all duration-500"
                style={{ backgroundColor: brand.accent }}
              />
            </motion.button>
          ))}
        </div>
      )}

      {section.layout === 'pages' && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {section.images.map((im, i) => (
            <motion.button
              key={im.name}
              type="button"
              {...reveal}
              transition={{ ...reveal.transition, delay: (i % 4) * 0.06 }}
              whileHover={{ y: -4 }}
              onClick={() => onOpen(section.images, i)}
              aria-label={`Ampliar: ${im.alt}`}
              className="group relative aspect-[595/842] rounded-lg overflow-hidden bg-gray-100 shadow-md hover:shadow-xl transition-shadow duration-300 cursor-zoom-in ring-1 ring-black/5"
            >
              <img src={src(im, true)} alt={im.alt} loading="lazy" className="w-full h-full object-cover" />
              <span className="absolute top-2 left-2 text-xs font-bold px-2 py-0.5 rounded bg-white/85 text-gray-700">
                {String(i + 1).padStart(2, '0')}
              </span>
            </motion.button>
          ))}
        </div>
      )}

      {section.layout === 'longform' && (
        <motion.div {...reveal} className="max-w-3xl mx-auto rounded-xl overflow-hidden shadow-xl ring-1 ring-black/5 bg-white">
          {section.images.map((im) => (
            <img key={im.name} src={src(im)} alt={im.alt} loading="lazy" className="w-full h-auto block" />
          ))}
        </motion.div>
      )}

      {section.pdf && (
        <motion.div {...reveal} className={`mt-10 ${section.layout === 'longform' ? 'text-center' : ''}`}>
          <a
            href={assetPath(section.pdf.href)}
            download
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
            style={{ backgroundColor: brand.accent, color: brand.onAccent }}
          >
            <Download size={18} />
            {section.pdf.label}
          </a>
        </motion.div>
      )}
    </section>
  );
}

function LightboxView({ state, onClose, onStep, slug }: {
  state: NonNullable<Lightbox>;
  onClose: () => void;
  onStep: (dir: 1 | -1) => void;
  slug: string;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const im = state.images[state.index];
  const many = state.images.length > 1;

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const trigger = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prev;
      trigger?.focus();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onStep(1);
      if (e.key === 'ArrowLeft') onStep(-1);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose, onStep]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label={im.alt}
      className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 md:p-10"
      onClick={onClose}
    >
      <button
        ref={closeRef}
        type="button"
        aria-label="Cerrar"
        onClick={onClose}
        className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-gray-900 flex items-center justify-center"
      >
        <X size={22} />
      </button>
      {many && (
        <>
          <button
            type="button"
            aria-label="Imagen anterior"
            onClick={(e) => { e.stopPropagation(); onStep(-1); }}
            className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white/80 hover:bg-white text-gray-900 flex items-center justify-center"
          >
            <ChevronLeft size={22} />
          </button>
          <button
            type="button"
            aria-label="Imagen siguiente"
            onClick={(e) => { e.stopPropagation(); onStep(1); }}
            className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white/80 hover:bg-white text-gray-900 flex items-center justify-center"
          >
            <ChevronRight size={22} />
          </button>
        </>
      )}
      <motion.img
        key={im.name}
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.25 }}
        src={assetPath(brandingImage(slug, im.name))}
        alt={im.alt}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[88vh] max-w-full w-auto object-contain rounded-lg shadow-2xl"
      />
      {many && (
        <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-sm text-white/80" aria-live="polite">
          {state.index + 1} / {state.images.length}
        </p>
      )}
    </motion.div>
  );
}

export default function BrandingCasePage({ slug }: { slug: string }) {
  const brand = BRANDING_CASES.find((c) => c.slug === slug)!;
  const others = BRANDING_CASES.filter((c) => c.slug !== slug);
  const [lightbox, setLightbox] = useState<Lightbox>(null);

  const open = useCallback((images: BrandImage[], index: number) => setLightbox({ images, index }), []);
  const close = useCallback(() => setLightbox(null), []);
  const step = useCallback(
    (dir: 1 | -1) =>
      setLightbox((lb) => (lb ? { ...lb, index: (lb.index + dir + lb.images.length) % lb.images.length } : lb)),
    [],
  );

  return (
    <div className="min-h-screen relative overflow-x-clip bg-white">
      <CaseHeader />

      <main id="main" className="relative">
        <Decor colors={brand.palette.map((p) => p.hex).filter((h) => h.toUpperCase() !== '#FFFFFF')} />

        {/* Hero */}
        <div className="relative z-10 pt-28 md:pt-32">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
            <p className="text-center text-sm font-bold uppercase tracking-[0.2em]" style={{ color: brand.accent }}>
              Branding · {brand.tagline}
            </p>
            <SectionTitle word={brand.name} color={brand.accent} showLabel={false} />
          </motion.div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 grid lg:grid-cols-[3fr_2fr] gap-10 lg:gap-16 items-start">
            <motion.div {...reveal}>
              <p className="text-xl md:text-2xl text-gray-700 leading-relaxed">{brand.summary}</p>
              <ul className="mt-8 flex flex-wrap gap-2" aria-label="Entregables">
                {brand.deliverables.map((d) => (
                  <li
                    key={d}
                    className="px-4 py-1.5 rounded-lg bg-white border-2 border-gray-200 text-sm font-semibold text-gray-700 shadow-sm"
                  >
                    {d}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div {...reveal} transition={{ ...reveal.transition, delay: 0.15 }}>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-gray-500 mb-4">Paleta</p>
              <ul className="grid gap-3" style={{ gridTemplateColumns: `repeat(${brand.palette.length}, minmax(0, 1fr))` }}>
                {brand.palette.map((c, i) => (
                  <motion.li
                    key={c.hex}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.2 + i * 0.08 }}
                    className="flex flex-col gap-2"
                  >
                    <span
                      className="aspect-[3/4] rounded-xl shadow-md ring-1 ring-black/10"
                      style={{ backgroundColor: c.hex }}
                    />
                    <span className="text-xs font-semibold text-gray-600 tracking-wide">{c.hex.toUpperCase()}</span>
                  </motion.li>
                ))}
              </ul>
              <nav aria-label="Secciones del proyecto" className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
                {brand.sections.map((s) => (
                  <a key={s.id} href={`#${s.id}`} className="text-gray-600 hover:text-gray-900 underline-offset-4 hover:underline">
                    {s.label}
                  </a>
                ))}
              </nav>
            </motion.div>
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
          {brand.sections.map((s) => (
            <Section key={s.id} brand={brand} section={s} onOpen={open} />
          ))}

          {/* Next case */}
          {others.map((o) => (
            <motion.div key={o.slug} {...reveal} className="mt-10">
              <Link
                href={`/branding/${o.slug}`}
                className="group grid md:grid-cols-2 rounded-xl overflow-hidden bg-white shadow-md hover:shadow-xl transition-shadow duration-300 ring-1 ring-black/5"
              >
                <div className="aspect-[4/3] md:aspect-auto md:min-h-72 overflow-hidden">
                  <img
                    src={assetPath(brandingImage(o.slug, o.cover))}
                    alt=""
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <p className="text-sm font-bold uppercase tracking-[0.2em]" style={{ color: o.accent }}>
                    Siguiente proyecto
                  </p>
                  <p className="mt-2 text-4xl md:text-5xl font-bold text-gray-900">{o.name}</p>
                  <p className="mt-2 text-gray-600">{o.tagline}</p>
                  <span className="mt-6 inline-flex items-center gap-2 font-semibold" style={{ color: o.accent }}>
                    Ver proyecto <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}

          <div className="mt-12 text-center">
            <Link
              href="/#portfolio"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg font-semibold bg-gray-900 text-white shadow-md hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
            >
              <ArrowLeft size={18} /> Volver al portfolio
            </Link>
          </div>
        </div>
      </main>

      <Footer />

      <AnimatePresence>
        {lightbox && <LightboxView state={lightbox} onClose={close} onStep={step} slug={brand.slug} />}
      </AnimatePresence>
    </div>
  );
}
