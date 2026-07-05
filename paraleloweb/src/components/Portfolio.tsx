'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/router';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Play } from 'lucide-react';
import { PORTFOLIO_PROJECTS } from '../constants';

export default function Portfolio() {
  const [filter, setFilter] = useState('Todos');
  const [visibleCount, setVisibleCount] = useState(6);
  const [selected, setSelected] = useState<number | null>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const router = useRouter();
  const basePath = router.basePath || '';
  const assetSrc = (path: string) => basePath ? `${basePath}/${path}` : path;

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

  return (
    <section id="portfolio" ref={ref} className="py-32 px-4 bg-gradient-to-br from-white via-gray-50 to-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        {PORTFOLIO_PROJECTS.map((project, idx) => (
          <motion.div
            key={idx}
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: Math.random() * 5 + 3, repeat: Infinity, delay: Math.random() * 2 }}
            className="absolute w-4 h-4 rounded-full"
            style={{ backgroundColor: project.color, left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }} className="text-center mb-20">
          <motion.div initial={{ scale: 0, rotate: 180 }} whileInView={{ scale: 1, rotate: 0 }} transition={{ duration: 0.8, type: "spring", stiffness: 200 }} viewport={{ once: true }} className="inline-block mb-6">
            <div className="px-6 py-3 rounded-full bg-gradient-to-r from-purple-100 to-pink-100 border border-gray-200">
              <span className="text-2xl">🚀</span>
              <span className="ml-2 font-semibold text-gray-700">Nuestro Portfolio</span>
            </div>
          </motion.div>
          <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} viewport={{ once: true }} className="text-5xl md:text-6xl font-bold mb-8 bg-gradient-to-r from-gray-900 via-purple-800 to-gray-900 bg-clip-text text-transparent">
            Mundos que Creamos
          </motion.h2>
          <motion.p initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }} viewport={{ once: true }} className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explora nuestros últimos proyectos y casos de éxito que demuestran cómo conectamos diferentes disciplinas creativas.
          </motion.p>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.6 }} viewport={{ once: true }} className="flex flex-wrap gap-4 justify-center mb-16">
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
              className={`px-8 py-3 rounded-2xl font-bold text-lg transition-all duration-300 ${filter === cat ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-xl' : 'bg-white border-2 border-gray-200 text-gray-700 hover:border-gray-300 shadow-lg hover:shadow-xl'}`}
            >
              {cat}
            </motion.button>
          ))}
        </motion.div>

        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {visible.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.8, rotateY: -15 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                exit={{ opacity: 0, scale: 0.8, rotateY: 15, transition: { duration: 0.3 } }}
                transition={{ duration: 0.6, delay: idx * 0.1, type: "spring", stiffness: 100 }}
                whileHover={{ y: -20, scale: 1.03, rotateY: 5, boxShadow: '0 25px 50px rgba(0,0,0,0.2)' }}
                className="group relative rounded-3xl overflow-hidden bg-white shadow-xl hover:shadow-2xl transition-all duration-500 cursor-pointer"
                onClick={() => setSelected(project.id)}
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500" style={{ background: `linear-gradient(135deg, ${project.color}, transparent)` }} />

                <div className="w-full h-64 relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
                  {project.mediaType === 'image' ? (
                    <img src={assetSrc(project.src)} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <video src={assetSrc(project.src)} autoPlay muted playsInline loop className="w-full h-full object-cover" />
                  )}

                  {project.mediaType === 'video' && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="w-16 h-16 rounded-full bg-black/40 flex items-center justify-center">
                        <Play className="text-white w-8 h-8 fill-white" />
                      </div>
                    </div>
                  )}

                  <motion.div initial={{ opacity: 0 }} whileHover={{ opacity: 1 }} transition={{ duration: 0.3 }} className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <motion.span initial={{ scale: 0.8, opacity: 0 }} whileHover={{ scale: 1, opacity: 1 }} transition={{ duration: 0.3 }} className="text-white font-bold text-lg">
                      Ver Proyecto →
                    </motion.span>
                  </motion.div>
                </div>

                <motion.div initial={{ width: 0 }} whileInView={{ width: "100%" }} transition={{ duration: 1, delay: idx * 0.2 + 0.5 }} viewport={{ once: true }} className="absolute bottom-0 left-0 h-1" style={{ backgroundColor: project.color }} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {hasMore && (
          <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1 }} viewport={{ once: true }} className="text-center mt-16">
            <motion.button whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }} whileTap={{ scale: 0.95 }} onClick={() => setVisibleCount((c) => c + 6)} className="px-8 py-4 rounded-2xl font-bold text-white text-lg transition-all duration-300 shadow-xl bg-gradient-to-r from-gray-800 to-gray-600 hover:from-gray-700 hover:to-gray-500">
              Cargar Más Proyectos
            </motion.button>
          </motion.div>
        )}

        <AnimatePresence>
          {selectedProject && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setSelected(null)}>
              <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-white rounded-3xl overflow-hidden max-w-5xl w-full max-h-[90vh] flex flex-col shadow-2xl" onClick={(e) => e.stopPropagation()}>
                <div className="flex justify-between items-center p-4 border-b">
                  <span className="text-sm font-bold uppercase tracking-wider" style={{ color: selectedProject.color }}>
                    {selectedProject.category}
                  </span>
                  <button onClick={() => setSelected(null)} className="text-gray-500 hover:text-gray-900 font-bold text-2xl leading-none px-2">×</button>
                </div>
                <div className="flex-1 overflow-auto bg-black flex items-center justify-center">
                  {selectedProject.mediaType === 'image' ? (
                    <img src={assetSrc(selectedProject.src)} alt="" className="max-h-[70vh] w-auto object-contain" />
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
