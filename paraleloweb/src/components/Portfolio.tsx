'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PORTFOLIO_PROJECTS } from '../constants';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { seededRandom } from '../utils/seededRandom';
import { assetPath } from '../utils/assetPath';

function MediaSkeleton({ src, type, alt }: { src: string; type: 'image' | 'video'; alt: string }) {
  const [loaded, setLoaded] = useState(false);
  const handleLoad = useCallback(() => setLoaded(true), []);

  return (
    <div className="w-full h-full relative">
      {!loaded && (
        <div className="absolute inset-0 bg-gradient-to-r from-gray-300 via-gray-200 to-gray-300 animate-pulse rounded-2xl" />
      )}
      {type === 'image' ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className={`w-full h-full object-cover transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
          onLoad={handleLoad}
        />
      ) : (
        <video
          src={`${src}#t=0.1`}
          preload="metadata"
          aria-label={alt}
          muted
          playsInline
          loop
          onMouseEnter={(e) => { void e.currentTarget.play().catch(() => {}); }}
          onMouseLeave={(e) => e.currentTarget.pause()}
          className={`w-full h-full object-cover transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
          onLoadedData={handleLoad}
        />
      )}
    </div>
  );
}

// Grid shows a small WebP for images; videos load metadata only (first frame)
// and play on hover. The full-size file is loaded only in the modal.
function thumbFor(p: { src: string; mediaType: string }): string {
  if (p.mediaType !== 'image') return p.src;
  const base = p.src.split('/').pop()!.replace(/\.[^.]+$/, '');
  return `portfolio/thumbs/${base}.webp`;
}

const rand = seededRandom(303);
const portfolioBgDots = PORTFOLIO_PROJECTS.map((project) => ({
  left: rand() * 100,
  top: rand() * 100,
  delay: rand() * 2,
  color: project.color,
}));

export default function Portfolio() {
  const [filter, setFilter] = useState('Todos');
  const [visibleCount, setVisibleCount] = useState(6);
  const [selected, setSelected] = useState<number | null>(null);
  const [cardRects, setCardRects] = useState<Map<number, DOMRect>>(new Map());
  const gridRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const assetSrc = assetPath;
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  // Modal: Escape to close, lock body scroll, move focus in and restore it on close.
  useEffect(() => {
    if (selected === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();
    const trigger = lastTriggerRef.current;
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      trigger?.focus();
    };
  }, [selected]);

  const categories = [
    'Todos',
    ...new Set(PORTFOLIO_PROJECTS.map((p) => p.category)),
  ];

  const filtered =
    filter === 'Todos'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === filter);

  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  const selectedProject = selected !== null ? PORTFOLIO_PROJECTS.find((p) => p.id === selected) ?? null : null;

  const openProject = (id: number, el: HTMLElement) => {
    const rect = el.getBoundingClientRect();
    setCardRects((prev) => new Map(prev).set(id, rect));
    lastTriggerRef.current = el;
    setSelected(id);
  };

  const cardOrigin = selected !== null && cardRects.has(selected)
    ? {
        x: cardRects.get(selected)!.left + cardRects.get(selected)!.width / 2,
        y: cardRects.get(selected)!.top + cardRects.get(selected)!.height / 2,
      }
    : null;

  return (
    <section id="portfolio" className="py-32 px-4 bg-gradient-to-br from-white via-gray-50 to-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        {portfolioBgDots.map((dot, idx) => (
          <div
            key={idx}
            className={`absolute w-4 h-4 rounded-full ${!prefersReducedMotion ? 'animate-[portfolio-dot_4s_ease-in-out_infinite]' : 'opacity-30'}`}
            style={{
              backgroundColor: dot.color,
              left: `${dot.left}%`,
              top: `${dot.top}%`,
              animationDelay: `${dot.delay}s`,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ scale: 0, rotate: 180 }}
            whileInView={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, type: "spring", stiffness: 200 }}
            viewport={{ once: true }}
            className="inline-block mb-6"
          >
            <div className="px-6 py-3 rounded-full bg-gradient-to-r from-purple-100 to-pink-100 border border-gray-200">
              <span className="text-2xl">🚀</span>
              <span className="ml-2 font-semibold text-gray-700">Nuestro Portfolio</span>
            </div>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-bold mb-8 bg-gradient-to-r from-gray-900 via-purple-800 to-gray-900 bg-clip-text text-transparent"
          >
            Mundos que Creamos
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Explora nuestros últimos proyectos y casos de éxito que demuestran cómo conectamos diferentes disciplinas creativas.
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-wrap gap-4 justify-center mb-16"
        >
          {categories.map((cat, idx) => (
            <motion.button
              key={cat}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: idx * 0.1 + 0.7 }}
              viewport={{ once: true }}
              onClick={() => { setFilter(cat); setVisibleCount(6); }}
              whileHover={{ scale: 1.05, boxShadow: '0 10px 20px rgba(0,0,0,0.1)' }}
              whileTap={{ scale: 0.95 }}
              className={`px-8 py-3 rounded-2xl font-bold text-lg transition-all duration-300 ${
                filter === cat
                  ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-xl'
                  : 'bg-white border-2 border-gray-200 text-gray-700 hover:border-gray-300 shadow-lg hover:shadow-xl'
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </motion.div>

        <motion.div ref={gridRef} layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {visible.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.8, rotateY: -15 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                exit={{ opacity: 0, scale: 0.8, rotateY: 15, transition: { duration: 0.3 } }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.1,
                  type: "spring",
                  stiffness: idx === 0 ? 150 : 100,
                  damping: idx === 0 ? 10 : 14,
                }}
                whileHover={{
                  y: -20,
                  scale: 1.03,
                  rotateY: 5,
                  boxShadow: '0 25px 50px rgba(0,0,0,0.2)'
                }}
                role="button"
                tabIndex={0}
                aria-label={`Ver proyecto de ${project.category} ${idx + 1}`}
                className="group relative rounded-3xl overflow-hidden bg-white shadow-xl hover:shadow-2xl transition-all duration-500 cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-500"
                onClick={(e) => openProject(project.id, e.currentTarget)}
                onKeyDown={(e) => {
                  if (e.target !== e.currentTarget) return;
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openProject(project.id, e.currentTarget);
                  }
                }}
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500" style={{ background: `linear-gradient(135deg, ${project.color}, transparent)` }} />

                <div className="w-full h-64 relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
                  <MediaSkeleton src={assetSrc(thumbFor(project))} type={project.mediaType} alt={`${project.category} — proyecto ${idx + 1}`} />

                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 bg-black/20 flex items-center justify-center"
                  >
                    <motion.span
                      initial={{ scale: 0.8, opacity: 0 }}
                      whileHover={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.3 }}
                      className="text-white font-bold text-lg"
                    >
                      Ver Proyecto →
                    </motion.span>
                  </motion.div>
                </div>

                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  transition={{ duration: 1, delay: idx * 0.2 + 0.5, ease: [0.16, 1, 0.3, 1] }}
                  viewport={{ once: true }}
                  className="absolute bottom-0 left-0 h-1"
                  style={{ backgroundColor: project.color }}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {hasMore && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            viewport={{ once: true }}
            className="text-center mt-16"
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setVisibleCount((c) => c + 6)}
              className="px-8 py-4 rounded-2xl font-bold text-white text-lg transition-all duration-300 shadow-xl bg-gradient-to-r from-gray-800 to-gray-600 hover:from-gray-700 hover:to-gray-500"
            >
              Cargar Más Proyectos
            </motion.button>
          </motion.div>
        )}

        {/* Modal - scales from clicked card position */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              role="dialog"
              aria-modal="true"
              aria-label={`Proyecto de ${selectedProject.category}`}
              className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
              onClick={() => setSelected(null)}
            >
              <motion.div
                initial={
                  cardOrigin && !prefersReducedMotion
                    ? { scale: 0.3, opacity: 0, x: cardOrigin.x - window.innerWidth / 2, y: cardOrigin.y - window.innerHeight / 2 }
                    : { scale: 0.9, opacity: 0 }
                }
                animate={{ scale: 1, opacity: 1, x: 0, y: 0 }}
                exit={
                  cardOrigin && !prefersReducedMotion
                    ? { scale: 0.3, opacity: 0, x: cardOrigin.x - window.innerWidth / 2, y: cardOrigin.y - window.innerHeight / 2 }
                    : { scale: 0.9, opacity: 0 }
                }
                transition={{ duration: 0.4, type: "spring", stiffness: 200, damping: 20 }}
                className="bg-white rounded-3xl overflow-hidden max-w-5xl w-full max-h-[90vh] flex flex-col shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex justify-between items-center p-4 border-b">
                  <span className="text-sm font-bold uppercase tracking-wider" style={{ color: selectedProject.color }}>
                    {selectedProject.category}
                  </span>
                  <button ref={closeButtonRef} aria-label="Cerrar" onClick={() => setSelected(null)} className="text-gray-500 hover:text-gray-900 font-bold text-2xl leading-none px-2">×</button>
                </div>
                <div className="flex-1 overflow-auto bg-black flex items-center justify-center">
                  {selectedProject.mediaType === 'image' ? (
                    <img src={assetSrc(selectedProject.src)} alt={`${selectedProject.category} — proyecto ampliado`} className="max-h-[70vh] w-auto object-contain" />
                  ) : (
                    <video src={assetSrc(selectedProject.src)} controls autoPlay muted playsInline className="max-h-[70vh] w-full" />
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
