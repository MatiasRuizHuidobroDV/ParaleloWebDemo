'use client';

import { useState, useRef, useCallback, useEffect, useMemo } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { PORTFOLIO_PROJECTS, PORTFOLIO_FILTER_EVENT } from '../constants';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { assetPath } from '../utils/assetPath';

function MediaSkeleton({ src, type, alt }: { src: string; type: 'image' | 'video'; alt: string }) {
  const [loaded, setLoaded] = useState(false);
  const handleLoad = useCallback(() => setLoaded(true), []);
  const videoRef = useRef<HTMLVideoElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  // Media can finish loading before React hydrates, so its load event is missed.
  useEffect(() => {
    if ((videoRef.current && videoRef.current.readyState >= 2) || imgRef.current?.complete) {
      setLoaded(true);
    }
  }, []);

  // Videos autoplay in a loop; pause them while off screen to save CPU and battery.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) void video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  return (
    <div className="w-full h-full relative">
      {!loaded && (
        <div className="absolute inset-0 bg-gray-200 animate-pulse" />
      )}
      {type === 'image' ? (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          loading="lazy"
          className={`w-full h-full object-cover transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
          onLoad={handleLoad}
        />
      ) : (
        <video
          ref={videoRef}
          src={src}
          preload="auto"
          autoPlay
          aria-label={alt}
          muted
          playsInline
          loop
          className={`w-full h-full object-cover transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
          onLoadedData={handleLoad}
        />
      )}
    </div>
  );
}

// Full-size media in the modal, with a spinner until it can be shown.
function ModalMedia({ src, type, alt }: { src: string; type: 'image' | 'video'; alt: string }) {
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const imgRef = useRef<HTMLImageElement>(null);
  const mediaClass = `max-h-[70vh] transition-opacity duration-300 ${status === 'ready' ? 'opacity-100' : 'opacity-0'}`;

  // A cached image can be complete before its load handler is attached.
  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) setStatus('ready');
  }, []);

  return (
    <div className="relative w-full min-h-[50vh] flex items-center justify-center">
      {status === 'loading' && (
        <div role="status" className="absolute inset-0 flex items-center justify-center">
          <span className="w-12 h-12 rounded-full border-4 border-white/20 border-t-white animate-spin" />
          <span className="sr-only">Cargando…</span>
        </div>
      )}
      {status === 'error' && (
        <p role="alert" className="absolute inset-0 flex items-center justify-center text-white">
          No se pudo cargar el archivo.
        </p>
      )}
      {type === 'image' ? (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          onLoad={() => setStatus('ready')}
          onError={() => setStatus('error')}
          className={`${mediaClass} w-auto object-contain`}
        />
      ) : (
        <video
          src={src}
          controls
          autoPlay
          muted
          playsInline
          aria-label={alt}
          onLoadedData={() => setStatus('ready')}
          onError={() => setStatus('error')}
          className={`${mediaClass} w-full`}
        />
      )}
    </div>
  );
}

// Fisher-Yates; returns a new array.
function shuffle<T>(items: readonly T[]): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

// Grid shows a small WebP for images; videos are the compressed files and
// autoplay muted in a loop. Full-size images are loaded only in the modal.
function thumbFor(p: { src: string; mediaType: string; thumb?: string }): string {
  if (p.thumb) return p.thumb;
  if (p.mediaType !== 'image') return p.src;
  const base = p.src.split('/').pop()!.replace(/\.[^.]+$/, '');
  return `portfolio/thumbs/${base}.webp`;
}


export default function Portfolio() {
  const [filter, setFilter] = useState('Todos');
  const [visibleCount, setVisibleCount] = useState(6);
  const [selected, setSelected] = useState<number | null>(null);
  const [cardRects, setCardRects] = useState<Map<number, DOMRect>>(new Map());
  const gridRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const assetSrc = assetPath;

  // "Todos" gets a new order on each visit. Shuffled after mount so the
  // server-rendered HTML and the first client render still match.
  const [shuffled, setShuffled] = useState(PORTFOLIO_PROJECTS);
  useEffect(() => {
    const frame = requestAnimationFrame(() => setShuffled(shuffle(PORTFOLIO_PROJECTS)));
    return () => cancelAnimationFrame(frame);
  }, []);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  // Service cards pick a filter before scrolling here.
  useEffect(() => {
    const onFilter = (e: Event) => {
      setFilter((e as CustomEvent<string>).detail);
      setVisibleCount(6);
    };
    window.addEventListener(PORTFOLIO_FILTER_EVENT, onFilter);
    return () => window.removeEventListener(PORTFOLIO_FILTER_EVENT, onFilter);
  }, []);

  const categories = [
    'Todos',
    ...new Set(PORTFOLIO_PROJECTS.map((p) => p.category)),
  ];

  const filtered = useMemo(
    () => (filter === 'Todos' ? shuffled : PORTFOLIO_PROJECTS.filter((p) => p.category === filter)),
    [filter, shuffled],
  );

  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  const filteredIds: number[] = useMemo(
    () => filtered.filter((p) => !p.href).map((p) => p.id),
    [filtered],
  );
  const step = useCallback(
    (dir: 1 | -1) => {
      setSelected((cur) => {
        if (cur === null || filteredIds.length === 0) return cur;
        const i = filteredIds.indexOf(cur);
        return filteredIds[(i + dir + filteredIds.length) % filteredIds.length];
      });
    },
    [filteredIds],
  );

  const modalOpen = selected !== null;

  // Modal: lock body scroll, move focus in and restore it on close.
  useEffect(() => {
    if (!modalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();
    const trigger = lastTriggerRef.current;
    return () => {
      document.body.style.overflow = prevOverflow;
      trigger?.focus();
    };
  }, [modalOpen]);

  // Modal keyboard: Escape closes, arrows navigate.
  useEffect(() => {
    if (!modalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [modalOpen, step]);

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
    <section id="portfolio" className="py-20 md:py-28 px-4 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.8, type: "spring", stiffness: 200 }}
            viewport={{ once: true }}
            className="inline-block mb-6"
          >
            <div className="text-sm uppercase tracking-[0.2em]">
              <span className="font-semibold text-gray-500">Nuestro Portfolio</span>
            </div>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6 text-gray-900"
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
              className={`px-6 py-2.5 rounded-lg font-semibold text-base transition-all duration-300 ${
                filter === cat
                  ? 'bg-gray-900 text-white shadow-md'
                  : 'bg-white border-2 border-gray-200 text-gray-700 hover:border-gray-300 shadow-lg hover:shadow-xl'
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </motion.div>

        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {visible.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, transition: { duration: 0.2 } }}
                transition={{ duration: 0.4, delay: (idx % 6) * 0.05 }}
                whileHover={{ y: -4 }}
                {...(project.href
                  ? {}
                  : { role: 'button', tabIndex: 0, 'aria-label': `Ver proyecto de ${project.category} ${idx + 1}` })}
                className="group relative flex flex-col h-full rounded-xl overflow-hidden bg-white shadow-md hover:shadow-xl transition-shadow duration-300 cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-500 has-[a:focus-visible]:ring-4 has-[a:focus-visible]:ring-blue-500"
                onClick={(e) => { if (!project.href) openProject(project.id, e.currentTarget); }}
                onKeyDown={(e) => {
                  if (project.href || e.target !== e.currentTarget) return;
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openProject(project.id, e.currentTarget);
                  }
                }}
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500" style={{ background: `linear-gradient(135deg, ${project.color}, transparent)` }} />

                <div className="w-full aspect-[4/3] relative overflow-hidden">
                  <MediaSkeleton src={assetSrc(thumbFor(project))} type={project.mediaType} alt={project.title ? `Captura de ${project.title}` : `${project.category} — proyecto ${idx + 1}`} />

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
                      {project.href ? 'Visitar sitio ↗' : 'Ver Proyecto →'}
                    </motion.span>
                  </motion.div>
                </div>

                {/* Same caption height on every card keeps each grid row aligned. */}
                <div className="h-32 p-5 flex flex-col justify-center">
                  {project.href ? (
                    <>
                      <h3 className="text-lg font-bold text-gray-900">
                        <a
                          href={project.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="after:absolute after:inset-0 focus:outline-none"
                        >
                          {project.title}
                          <span className="sr-only"> (abre en una pestaña nueva)</span>
                        </a>
                      </h3>
                      <p className="mt-1 text-sm text-gray-600 line-clamp-2">{project.description}</p>
                    </>
                  ) : (
                    <span className="text-sm font-bold uppercase tracking-wider" style={{ color: project.color }}>
                      {project.category}
                    </span>
                  )}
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
        </div>

        {hasMore && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            viewport={{ once: true }}
            className="text-center mt-16"
          >
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setVisibleCount((c) => c + 6)}
              className="px-8 py-3.5 rounded-lg font-semibold text-white text-base transition-all duration-300 shadow-md bg-gray-900 hover:bg-gray-700"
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
                className="bg-white rounded-xl overflow-hidden max-w-5xl w-full max-h-[90vh] flex flex-col shadow-lg"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex justify-between items-center p-4 border-b">
                  <span className="text-sm font-bold uppercase tracking-wider" style={{ color: selectedProject.color }}>
                    {selectedProject.category}
                  </span>
                  <button ref={closeButtonRef} aria-label="Cerrar" onClick={() => setSelected(null)} className="text-gray-500 hover:text-gray-900 font-bold text-2xl leading-none px-2">×</button>
                </div>
                <div className="relative flex-1 overflow-auto bg-black flex items-center justify-center">
                  <button
                    onClick={() => step(-1)}
                    aria-label="Proyecto anterior"
                    className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/80 hover:bg-white text-gray-900 flex items-center justify-center"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    onClick={() => step(1)}
                    aria-label="Proyecto siguiente"
                    className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/80 hover:bg-white text-gray-900 flex items-center justify-center"
                  >
                    <ChevronRight size={20} />
                  </button>
                  {/* Keyed so each project starts in the loading state. */}
                  <ModalMedia
                    key={selectedProject.id}
                    src={assetSrc(selectedProject.src)}
                    type={selectedProject.mediaType}
                    alt={`${selectedProject.category} — proyecto ampliado`}
                  />
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
