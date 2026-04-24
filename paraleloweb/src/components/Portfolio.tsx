'use client';

import { useState } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { useRef } from 'react';
import { PORTFOLIO_PROJECTS } from '../constants';

export default function Portfolio() {
  const [filter, setFilter] = useState('Todos');
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const categories = [
    'Todos',
    ...new Set(PORTFOLIO_PROJECTS.map((p) => p.category)),
  ];

  const filtered =
    filter === 'Todos'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="portfolio" ref={ref} className="py-32 px-4 bg-gradient-to-br from-white via-gray-50 to-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        {PORTFOLIO_PROJECTS.map((project, idx) => (
          <motion.div
            key={idx}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.7, 0.3]
            }}
            transition={{
              duration: Math.random() * 5 + 3,
              repeat: Infinity,
              delay: Math.random() * 2
            }}
            className="absolute w-4 h-4 rounded-full"
            style={{
              backgroundColor: project.color,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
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
            Explora nuestros últimos proyectos y casos de éxito que demuestran
            cómo conectamos diferentes disciplinas creativas.
          </motion.p>
        </motion.div>

        {/* Filter Buttons */}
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
              onClick={() => setFilter(cat)}
              whileHover={{
                scale: 1.05,
                boxShadow: '0 10px 20px rgba(0,0,0,0.1)'
              }}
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

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.8, rotateY: -15 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                exit={{
                  opacity: 0,
                  scale: 0.8,
                  rotateY: 15,
                  transition: { duration: 0.3 }
                }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.1,
                  type: "spring",
                  stiffness: 100
                }}
                whileHover={{
                  y: -20,
                  scale: 1.03,
                  rotateY: 5,
                  boxShadow: '0 25px 50px rgba(0,0,0,0.2)'
                }}
                className="group relative rounded-3xl overflow-hidden bg-white shadow-xl hover:shadow-2xl transition-all duration-500 cursor-pointer"
              >
                {/* Background gradient overlay */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500"
                  style={{
                    background: `linear-gradient(135deg, ${project.color}, transparent)`
                  }}
                />

                {/* Image Placeholder with animated background */}
                <div
                  className="w-full h-64 relative overflow-hidden group-hover:scale-105 transition-transform duration-500"
                  style={{ backgroundColor: project.color }}
                >
                  {/* Animated geometric shapes */}
                  <motion.div
                    animate={{
                      rotate: [0, 360],
                      scale: [1, 1.2, 1]
                    }}
                    transition={{
                      duration: 8,
                      repeat: Infinity,
                      delay: idx * 0.5
                    }}
                    className="absolute top-4 right-4 w-8 h-8 border-2 border-white/30 rounded-full"
                  />
                  <motion.div
                    animate={{
                      x: [0, 20, 0],
                      y: [0, -10, 0]
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      delay: idx * 0.3
                    }}
                    className="absolute bottom-4 left-4 w-6 h-6 bg-white/20 rounded-lg"
                  />

                  <div className="w-full h-full flex items-center justify-center text-center p-6">
                    <motion.span
                      whileHover={{ scale: 1.1 }}
                      className="text-2xl font-bold text-white opacity-90 group-hover:opacity-100 transition-opacity"
                    >
                      {project.title}
                    </motion.span>
                  </div>

                  {/* Hover overlay */}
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

                {/* Content */}
                <div className="p-8">
                  <motion.span
                    whileHover={{ scale: 1.05 }}
                    className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase mb-3 shadow-sm"
                    style={{
                      backgroundColor: `${project.color}20`,
                      color: project.color
                    }}
                  >
                    {project.category}
                  </motion.span>
                  <motion.h3
                    whileHover={{ scale: 1.02 }}
                    className="text-2xl font-bold mb-4 group-hover:text-gray-900 transition-colors"
                  >
                    {project.title}
                  </motion.h3>
                  <motion.a
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 400 }}
                    href="#"
                    className="inline-flex items-center font-semibold transition-colors"
                    style={{ color: project.color }}
                  >
                    Ver caso de estudio
                    <motion.span
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="ml-2"
                    >
                      →
                    </motion.span>
                  </motion.a>
                </div>

                {/* Animated border */}
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  transition={{ duration: 1, delay: idx * 0.2 + 0.5 }}
                  viewport={{ once: true }}
                  className="absolute bottom-0 left-0 h-1"
                  style={{ backgroundColor: project.color }}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Load more button */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{
              scale: 1.05,
              boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
            }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 rounded-2xl font-bold text-white text-lg transition-all duration-300 shadow-xl bg-gradient-to-r from-gray-800 to-gray-600 hover:from-gray-700 hover:to-gray-500"
          >
            Cargar Más Proyectos
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
