'use client';

import { motion } from 'framer-motion';
import { useRef } from 'react';
import { PARALELO_COLORS } from '../constants';
import { Lightbulb, Cpu, BarChart3 } from 'lucide-react';

export default function About() {
  const ref = useRef(null);

  return (
    <section id="nosotros" ref={ref} className="py-20 md:py-28 px-4 bg-white relative overflow-hidden">
      {/* Background decorative elements - CSS animated */}
      <div className="absolute inset-0 opacity-5">
        <div
          className={`absolute top-20 left-20 w-32 h-32 border-2 rounded-full `}
          style={{ borderColor: PARALELO_COLORS.cyan }}
        />
        <div
          className={`absolute bottom-20 right-20 w-24 h-24 border-2 rounded-full `}
          style={{ borderColor: PARALELO_COLORS.pink }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section header - slide from left instead of standard fade-up */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.6, type: "spring", stiffness: 150, damping: 12 }}
            viewport={{ once: true }}
            className="inline-block mb-6"
          >
            <div className="text-sm uppercase tracking-[0.2em]">
              <span className="font-semibold text-gray-500">Nuestro Universo</span>
            </div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6 text-gray-900"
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
              className={`font-bold mx-2 text-cyan-500`}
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
              icon: Lightbulb,
              direction: -30,
            },
            {
              title: 'Tecnología',
              description: 'Soluciones digitales modernas y robustas.',
              color: PARALELO_COLORS.pink,
              icon: Cpu,
              direction: 0,
            },
            {
              title: 'Estrategia',
              description: 'Decisiones fundamentadas en datos y análisis.',
              color: PARALELO_COLORS.blue,
              icon: BarChart3,
              direction: 30,
            },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: item.direction }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: idx * 0.2, type: "spring", stiffness: 120, damping: 14 }}
              viewport={{ once: true }}
              whileHover={{ y: -8, scale: 1.02, boxShadow: '0 20px 40px rgba(0,0,0,0.08)' }}
              className="p-8 rounded-xl bg-white shadow-sm hover:shadow-lg transition-shadow"
            >
              <item.icon size={36} className="mb-4" style={{ color: item.color }} />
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
              { color: PARALELO_COLORS.cyan, name: 'Innovación', ink: 'text-gray-900' },
              { color: PARALELO_COLORS.pink, name: 'Creatividad', ink: 'text-gray-900' },
              { color: PARALELO_COLORS.green, name: 'Sostenibilidad', ink: 'text-white' },
              { color: PARALELO_COLORS.gold, name: 'Excelencia', ink: 'text-gray-900' },
              { color: PARALELO_COLORS.blue, name: 'Tecnología', ink: 'text-white' },
              { color: PARALELO_COLORS.red, name: 'Pasión', ink: 'text-white' },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.6, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 + idx * 0.08, type: "spring", stiffness: 200 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.06, y: -4 }}
                className={`group relative aspect-square rounded-xl shadow-md overflow-hidden flex items-center justify-center p-3 text-center ${item.ink}`}
                style={{ backgroundColor: item.color }}
              >
                {/* Soft sheen for depth */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/30 via-transparent to-black/10 pointer-events-none" />
                <span className="absolute top-2.5 left-3 text-[11px] font-bold tracking-widest opacity-60">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="relative font-bold uppercase tracking-wide text-[11px] sm:text-xs lg:text-sm leading-tight break-words hyphens-auto transition-transform duration-300 group-hover:-translate-y-0.5">
                  {item.name}
                </span>
                <span className="absolute bottom-0 left-0 h-1 w-full origin-left scale-x-0 bg-current transition-transform duration-500 group-hover:scale-x-100" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
