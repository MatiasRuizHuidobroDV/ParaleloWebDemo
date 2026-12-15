'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { PARALELO_COLORS } from '../constants';
import { useReducedMotion } from '../hooks/useReducedMotion';

export default function About() {
  const ref = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], [0, -80]);

  return (
    <section id="nosotros" ref={ref} className="py-32 px-4 bg-gradient-to-br from-gray-50 via-white to-gray-50 relative overflow-hidden">
      {/* Background decorative elements - CSS animated */}
      <div className="absolute inset-0 opacity-5">
        <div
          className={`absolute top-20 left-20 w-32 h-32 border-2 rounded-full ${!prefersReducedMotion ? 'animate-[about-rotate-cw_50s_linear_infinite]' : ''}`}
          style={{ borderColor: PARALELO_COLORS.cyan }}
        />
        <div
          className={`absolute bottom-20 right-20 w-24 h-24 border-2 rounded-full ${!prefersReducedMotion ? 'animate-[about-rotate-ccw_40s_linear_infinite]' : ''}`}
          style={{ borderColor: PARALELO_COLORS.pink }}
        />
      </div>

      {/* Parallax background element */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
      >
        <div className="absolute top-1/4 right-1/4 w-64 h-64 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-48 h-48 rounded-full bg-gradient-to-tr from-pink-400 to-purple-500 blur-3xl" />
      </motion.div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section header - slide from left instead of standard fade-up */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.6, type: "spring", stiffness: 150, damping: 12 }}
            viewport={{ once: true }}
            className="inline-block mb-6"
          >
            <div className="px-6 py-3 rounded-full bg-gradient-to-r from-cyan-100 to-pink-100 border border-gray-200">
              <span className="text-2xl">🌌</span>
              <span className="ml-2 font-semibold text-gray-700">Nuestro Universo</span>
            </div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-bold mb-8 bg-gradient-to-r from-gray-900 via-gray-700 to-gray-900 bg-clip-text text-transparent"
          >
            ¿Qué es PARALELO?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed"
          >
            Somos una agencia multimedia argentina que trabaja en múltiples
            <span
              className={`font-bold mx-2 ${!prefersReducedMotion ? 'animate-[about-color-cycle_4s_ease-in-out_infinite]' : 'text-cyan-500'}`}
            >
              disciplinas simultáneamente
            </span>
            como mundos paralelos que convergen en soluciones creativas e innovadoras.
          </motion.p>
        </motion.div>

        {/* Disciplines Grid - staggered with clip-path reveal */}
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: 'Creatividad',
              description: 'Ideas originales que rompen esquemas y captan atención.',
              color: PARALELO_COLORS.cyan,
              icon: '🎨',
              direction: -30,
            },
            {
              title: 'Tecnología',
              description: 'Soluciones digitales modernas y robustas.',
              color: PARALELO_COLORS.pink,
              icon: '⚡',
              direction: 0,
            },
            {
              title: 'Estrategia',
              description: 'Decisiones fundamentadas en datos y análisis.',
              color: PARALELO_COLORS.blue,
              icon: '📊',
              direction: 30,
            },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: item.direction, rotateZ: idx === 1 ? 0 : (idx === 0 ? -3 : 3) }}
              whileInView={{ opacity: 1, x: 0, rotateZ: 0 }}
              transition={{ duration: 0.7, delay: idx * 0.2, type: "spring", stiffness: 120, damping: 14 }}
              viewport={{ once: true }}
              whileHover={{ y: -8, scale: 1.02, boxShadow: '0 20px 40px rgba(0,0,0,0.08)' }}
              className="p-8 rounded-xl bg-white shadow-sm hover:shadow-lg transition-shadow"
            >
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
              <p className="text-gray-600">{item.description}</p>
              <div
                className="h-1 w-12 mt-4 rounded-full"
                style={{ backgroundColor: item.color }}
              />
            </motion.div>
          ))}
        </div>

        {/* Color Palette Explanation - slide from right */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4, type: "spring", stiffness: 100 }}
          viewport={{ once: true }}
          className="mt-20 p-12 rounded-2xl bg-white shadow-lg"
        >
          <h3 className="text-2xl font-bold mb-8 text-center">
            Nuestros Mundos Paralelos
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
            {[
              { color: PARALELO_COLORS.cyan, name: 'Innovación' },
              { color: PARALELO_COLORS.pink, name: 'Creatividad' },
              { color: PARALELO_COLORS.green, name: 'Sostenibilidad' },
              { color: PARALELO_COLORS.gold, name: 'Excelencia' },
              { color: PARALELO_COLORS.blue, name: 'Tecnología' },
              { color: PARALELO_COLORS.red, name: 'Pasión' },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.6, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 + idx * 0.08, type: "spring", stiffness: 200 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.08, y: -4 }}
                className="text-center"
              >
                <div
                  className="w-full aspect-square rounded-xl mb-3 shadow-md"
                  style={{ backgroundColor: item.color }}
                />
                <p className="font-semibold text-gray-700">{item.name}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
